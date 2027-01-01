import { createScreenProgram } from "./webgl-program";

/** Efek Latara dalam GLSL. Rumusnya mengikuti src/common.wgsl di aplikasi. */
const fragmentSource = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 resolution, pictureSize, mouse;
uniform float time, mode, bands[16];
uniform sampler2D picture;
out vec4 result;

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
    float speed = 0.5 + 0.3 * seed - layer * 0.08;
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

float noiseHeight(vec2 cell) {
  uvec2 place = uvec2(ivec2(cell));
  uint mixed = place.x * 374761393u + place.y * 668265263u;
  mixed = (mixed ^ (mixed >> 13u)) * 1274126177u;
  return float((mixed ^ (mixed >> 16u)) & 65535u) / 65535.0;
}

float driftingNoise(vec2 position, float speed) {
  vec2 moved = position + vec2(time * speed, 0.0);
  vec2 cell = floor(moved);
  vec2 inside = moved - cell;
  vec2 weight = inside * inside * inside * (inside * (inside * 6.0 - 15.0) + 10.0);
  float top = mix(noiseHeight(cell), noiseHeight(cell + vec2(1.0, 0.0)), weight.x);
  float bottom = mix(noiseHeight(cell + vec2(0.0, 1.0)), noiseHeight(cell + 1.0), weight.x);
  return mix(top, bottom, weight.y);
}

float fogAmount(vec2 position) {
  float x = position.x;
  float y = position.y;
  float wide = driftingNoise(vec2(x * 1.2, y * 2.6 + x * 0.5), 0.048);
  float middle = driftingNoise(vec2(x * 2.6, y * 5.0 - x * 1.3) + 7.0, 0.127);
  float small = driftingNoise(vec2(x * 5.5, y * 10.0 + x * 3.0) + 19.0, 0.223);
  float thickness = smoothstep(0.25, 0.85, wide * 0.55 + middle * 0.3 + small * 0.15);
  return thickness * mix(0.12, 0.8, smoothstep(0.15, 1.0, y));
}

vec4 fallingLeaves(vec2 screenPosition) {
  vec4 leaves = vec4(0.0);
  for (int i = 0; i < 3; i++) {
    float layer = float(i);
    float cells = 7.0 - layer * 2.0;
    float fallSpeed = floor(cells * (4.0 + layer * 1.5)) / 62.83;
    float wind = 0.3 * sin(time * 0.2 + layer * 2.0) + layer * 0.41;
    float x = (screenPosition.x - screenPosition.y * 0.25) * cells + wind;
    float start = random(vec2(floor(x), layer * 31.0 + 5.0)) * 30.0;
    vec2 position = vec2(x, screenPosition.y * cells + start - time * fallSpeed);
    vec2 seed = floor(position) + vec2(0.0, layer * 101.0);
    if (random(seed + 7.0) > 0.45) continue;
    float choice = random(seed + 41.0);
    float swing = time * floor(8.0 + 8.0 * choice) * 0.1 + choice * 40.0;
    vec2 center = vec2(0.35 + 0.3 * random(seed) + 0.14 * sin(swing), 0.5);
    float angle = choice * 6.28 + 0.9 * sin(swing + 1.0);
    vec2 offset = fract(position) - center;
    float along = offset.x * cos(angle) + offset.y * sin(angle);
    float across = offset.y * cos(angle) - offset.x * sin(angle);
    float halfLength = 0.10 + 0.04 * random(seed + 83.0);
    float halfWidth = halfLength * (0.12 + 0.36 * abs(cos(swing * 2.0)));
    float end = clamp(along / halfLength, -1.0, 1.0);
    float edge = halfWidth * (1.0 - end * end) - abs(across);
    float softness = cells / resolution.y * (1.0 + layer);
    float alpha = smoothstep(0.0, softness * 1.5, edge);
    float vein = 1.0 - 0.25 * (1.0 - smoothstep(0.0, softness * 1.5, abs(across)));
    vec3 color = mix(vec3(0.62, 0.20, 0.07), vec3(0.93, 0.62, 0.16), random(seed + 19.0));
    leaves = mix(leaves, vec4(color * vein, 1.0), alpha);
  }
  return leaves;
}

float fireflyLight(vec2 screenPosition) {
  float light = 0.0;
  for (int i = 0; i < 3; i++) {
    float layer = float(i);
    vec2 position = screenPosition * (4.0 + layer * 2.5) + layer * 0.37;
    vec2 seed = floor(position) + layer * 57.0;
    if (random(seed + 7.0) > 0.6) continue;
    float choice = random(seed);
    float speed = floor(2.0 + 4.0 * choice) * 0.1;
    vec2 wander = sin(vec2(time * speed + choice * 50.0, time * (speed + 0.1) + choice * 90.0));
    float glow = max(1.0 - distance(fract(position), 0.5 + 0.22 * wander) / 0.26, 0.0);
    float blink = max(sin(time * (speed + 0.4) + choice * 70.0), 0.0);
    light += (pow(glow, 4.0) * 0.8 + smoothstep(0.86, 0.95, glow)) * blink;
  }
  return light * smoothstep(0.2, 0.55, screenPosition.y);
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
  float pulse = mode == 6.0 ? bass * bass : 0.0;
  vec2 perAxis = resolution / pictureSize;
  float scale = max(perAxis.x, perAxis.y) * 1.05 * (1.0 + 0.13 * pulse);
  vec2 visible = resolution / (pictureSize * scale);
  vec2 uv = 0.5 + (pixel / resolution - 0.5) * visible + mouse * 0.02;
  vec3 color = texture(picture, uv).rgb;
  vec2 position = pixel / resolution.y;
  if (mode == 1.0) color = mix(color, vec3(0.78, 0.86, 0.95), min(rainAmount(position), 1.0));
  if (mode == 2.0) color = mix(color, vec3(1.0), min(snowAmount(position), 1.0));
  if (mode == 3.0) color = mix(color, vec3(0.86, 0.89, 0.93), fogAmount(position));
  if (mode == 4.0) {
    vec4 leaves = fallingLeaves(position);
    color = color * (1.0 - leaves.a) + leaves.rgb;
  }
  if (mode == 5.0) color += vec3(1.0, 0.86, 0.38) * fireflyLight(position);
  color *= 1.0 + min(0.2 * pulse, 0.25);
  vec2 fromCenter = abs(pixel / resolution - 0.5) * 2.0;
  float edge = max(pow(fromCenter.x, 5.0), pow(fromCenter.y, 5.0));
  color += vec3(1.0, 0.72, 0.36) * edge * min(pulse * 0.45, 0.55) * max(1.0 - color, 0.0);
  if (mode == 7.0) color = mix(color, vec3(0.93, 0.85, 0.68), spectrumAmount(pixel));
  result = vec4(color, 1.0);
}`;

export type DemoFrame = {
  seconds: number;
  /** 1 hujan, 2 salju, 3 kabut, 4 daun, 5 kunang-kunang, 6 denyut, 7 spektrum. */
  mode: number;
  mouse: [number, number];
  bands: Float32Array;
};

/** `null` kalau browser menolak shadernya. */
export function compileEffects(gl: WebGL2RenderingContext, picture: HTMLImageElement) {
  const program = createScreenProgram(gl, fragmentSource);
  if (!program) return null;
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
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
  gl.useProgram(program);
  gl.uniform2f(locate("pictureSize"), picture.naturalWidth, picture.naturalHeight);

  return ({ seconds, mode, mouse, bands }: DemoFrame) => {
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform2f(uniforms.resolution, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform1f(uniforms.time, seconds);
    gl.uniform1f(uniforms.mode, mode);
    gl.uniform2f(uniforms.mouse, ...mouse);
    gl.uniform1fv(uniforms.bands, bands);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
