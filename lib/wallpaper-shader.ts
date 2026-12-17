/** Efek Latara dalam GLSL. Rumusnya mengikuti src/common.wgsl di aplikasi. */
const vertexSource = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

const fragmentSource = `
precision highp float;
uniform vec2 resolution, pictureSize, mouse;
uniform float time, mode, bands[16];
uniform sampler2D picture;

float random(vec2 seed) {
  vec2 mixed = fract(seed * vec2(0.1031, 0.1030) + 0.137);
  vec2 folded = mixed + dot(mixed, mixed.yx + 33.33);
  return fract((folded.x + folded.y) * folded.x * 7.31);
}

float rainAmount(vec2 position) {
  float amount = 0.0;
  for (int i = 0; i < 3; i++) {
    float layer = float(i);
    float x = (position.x + position.y * 0.06) * (55.0 + layer * 45.0);
    float seed = random(vec2(floor(x), layer * 17.0 + 3.0));
    float speed = 1.0 + 0.6 * seed - layer * 0.16;
    float headDistance = fract(seed * 13.7 + time * speed - position.y * 0.8);
    float streak = max(1.0 - headDistance / (0.10 - layer * 0.02), 0.0);
    float thickness = 1.0 - smoothstep(0.02, 0.10, abs(fract(x) - 0.5));
    amount += streak * thickness * (0.34 - layer * 0.08);
  }
  return amount;
}

float snowAmount(vec2 position) {
  float amount = 0.0;
  for (int i = 0; i < 5; i++) {
    float layer = float(i);
    float cells = 5.0 + layer * 3.0;
    float sway = 0.25 * sin(time * (0.3 + 0.1 * layer) + position.y * 3.0 + layer);
    vec2 place = vec2(
      position.x * cells + sway + layer * 0.37,
      position.y * cells - time * cells * (0.11 - layer * 0.01)
    );
    vec2 seed = floor(place) + vec2(0.0, layer * 101.0);
    vec2 center = vec2(0.25 + 0.5 * random(seed), 0.25 + 0.5 * random(seed + 41.0));
    float radius = 0.05 + 0.07 * random(seed + 83.0);
    float flake = 1.0 - smoothstep(radius * 0.3, radius, distance(fract(place), center));
    amount += flake * (0.85 - layer * 0.12);
  }
  return amount;
}

float bandAt(float index) {
  float level = 0.0;
  for (int i = 0; i < 16; i++) {
    level += bands[i] * max(1.0 - abs(float(i) - index), 0.0);
  }
  return level;
}

float spectrumAmount(vec2 pixel) {
  float halfWidth = min(0.36 * resolution.x / resolution.y, 0.75);
  float x = abs(pixel.x - resolution.x * 0.5) / resolution.y;
  if (x >= halfWidth) return 0.0;
  float bar = x / halfWidth * 32.0;
  float level = bandAt(floor(bar) / 31.0 * 15.0);
  float height = 0.93 - pixel.y / resolution.y;
  bool isFilled = height >= 0.0 && height < level * 0.26 && abs(fract(bar) - 0.5) < 0.32;
  return isFilled ? 0.85 : 0.0;
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y);
  float average = bands[0] * 0.35 + bands[1] * 0.3 + bands[2] * 0.2 + bands[3] * 0.15;
  float bass = mix(average, max(bands[0], bands[1]), 0.6);
  float pulse = mode == 3.0 ? bass * bass : 0.0;
  vec2 perAxis = resolution / pictureSize;
  float scale = max(perAxis.x, perAxis.y) * 1.05 * (1.0 + 0.13 * pulse);
  vec2 visible = resolution / (pictureSize * scale);
  vec2 uv = 0.5 + (pixel / resolution - 0.5) * visible + mouse * 0.02;
  vec3 color = texture2D(picture, uv).rgb;
  vec2 position = pixel / resolution.y;
  if (mode == 1.0) color = mix(color, vec3(0.78, 0.86, 0.95), min(rainAmount(position), 1.0));
  if (mode == 2.0) color = mix(color, vec3(1.0), min(snowAmount(position), 1.0));
  color *= 1.0 + min(0.2 * pulse, 0.25);
  vec2 fromCenter = abs(pixel / resolution - 0.5) * 2.0;
  float edge = max(pow(fromCenter.x, 5.0), pow(fromCenter.y, 5.0));
  color += vec3(1.0, 0.72, 0.36) * edge * min(pulse * 0.45, 0.55) * max(1.0 - color, 0.0);
  if (mode == 4.0) color = mix(color, vec3(0.93, 0.85, 0.68), spectrumAmount(pixel));
  gl_FragColor = vec4(color, 1.0);
}`;

export type DemoFrame = {
  seconds: number;
  /** 1 hujan, 2 salju, 3 denyut, 4 spektrum. */
  mode: number;
  mouse: [number, number];
  bands: Float32Array;
};

/** `null` kalau browser tidak mendukung WebGL; gambar diamnya tetap tampil. */
export function compileDemo(canvas: HTMLCanvasElement, picture: HTMLImageElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [setting, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, setting, value);
  }
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
  const locate = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    resolution: locate("resolution"),
    time: locate("time"),
    mode: locate("mode"),
    mouse: locate("mouse"),
    bands: locate("bands"),
  };
  gl.uniform2f(locate("pictureSize"), picture.naturalWidth, picture.naturalHeight);

  return ({ seconds, mode, mouse, bands }: DemoFrame) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, seconds);
    gl.uniform1f(uniforms.mode, mode);
    gl.uniform2f(uniforms.mouse, ...mouse);
    gl.uniform1fv(uniforms.bands, bands);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
