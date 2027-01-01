import { createScreenProgram } from "./webgl-program";

/** Laut yang sama dengan aplikasinya: terjemahan src/ocean*.wgsl ke GLSL, untuk cuaca cerah. */
const fragmentSource = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 resolution;
uniform float waveTime, cloudDrift, solarHour;
uniform sampler2D noise;
out vec4 result;

const float cloudiness = 0.45;
const float waveHeight = 0.9;
const float PI = 3.14159265;
// Letak cakrawala dari atas layar. Sama dengan HORIZON di scene_renderer.rs.
const float HORIZON = 0.58;
const float FOCAL_LENGTH = 1.05;
struct Light {
  vec3 sun;
  vec3 moon;
  // 0 malam, 1 siang.
  float day;
  // 1 saat matahari di cakrawala.
  float dusk;
  // Terang bulan; 0 selama masih ada cahaya matahari.
  float moonlight;
  vec3 zenith;
  vec3 horizon;
  vec3 glow;
};

float latticeValue(vec2 cell) {
  uvec2 place = uvec2(ivec2(cell));
  uint mixed = place.x * 374761393u + place.y * 668265263u;
  mixed = (mixed ^ (mixed >> 13u)) * 1274126177u;
  return float((mixed ^ (mixed >> 16u)) & 65535u) / 65535.0;
}

float noiseAt(ivec2 cell) {
  return texelFetch(noise, cell & ivec2(255), 0).r;
}

float smoothNoise(vec2 position) {
  vec2 cell = floor(position);
  vec2 inside = position - cell;
  vec2 weight = inside * inside * (3.0 - 2.0 * inside);
  ivec2 corner = ivec2(cell);
  float top = mix(noiseAt(corner), noiseAt(corner + ivec2(1, 0)), weight.x);
  float bottom = mix(noiseAt(corner + ivec2(0, 1)), noiseAt(corner + ivec2(1, 1)), weight.x);
  return mix(top, bottom, weight.y);
}

float layeredNoise(vec2 start, int layerCount) {
  vec2 position = start;
  float amount = 0.0;
  float strength = 0.5;
  for (int layer = 0; layer < layerCount; layer++) {
    amount += strength * smoothNoise(position);
    position = mat2(1.6, 1.2, -1.2, 1.6) * position + 17.3;
    strength *= 0.5;
  }
  return amount;
}

// progress 0 di cakrawala kiri, 1 di cakrawala kanan.
vec3 skyPath(float progress, float highest) {
  float height = sin(progress * PI) * highest;
  float side = mix(-0.40, 0.40, progress);
  return normalize(vec3(side, height, 1.0));
}

Light lightAt(float hour) {
  Light light;
  light.sun = skyPath((hour - 6.0) / 12.0, 2.2);
  light.moon = skyPath(fract((hour - 18.0) / 24.0) * 2.0, 0.42);
  float sunHeight = light.sun.y;
  light.day = smoothstep(-0.20, 0.32, sunHeight);
  light.dusk = smoothstep(-0.32, 0.02, sunHeight) * (1.0 - smoothstep(0.10, 0.60, sunHeight));
  light.moonlight = (1.0 - light.day) * pow(1.0 - light.dusk, 5.0)
    * smoothstep(0.0, 0.06, light.moon.y);
  vec3 nightZenith = vec3(0.006, 0.012, 0.035);
  vec3 nightHorizon = vec3(0.022, 0.040, 0.085);
  vec3 dayZenith = vec3(0.075, 0.235, 0.56);
  vec3 dayHorizon = vec3(0.50, 0.68, 0.84);
  vec3 duskZenith = vec3(0.085, 0.085, 0.27);
  vec3 duskHorizon = vec3(0.95, 0.30, 0.13);
  light.zenith = mix(mix(nightZenith, dayZenith, light.day), duskZenith, light.dusk * 0.75);
  light.horizon = mix(mix(nightHorizon, dayHorizon, light.day), duskHorizon, light.dusk * 0.85);
  light.glow = mix(vec3(1.0, 0.93, 0.80), vec3(1.5, 0.50, 0.12), light.dusk)
    * smoothstep(-0.18, 0.06, sunHeight);
  return light;
}

// Langit tanpa awan, matahari, dan bintang.
vec3 clearSky(vec3 direction, Light light) {
  float height = clamp(direction.y, 0.0, 1.0);
  float towardSun = max(dot(direction, light.sun), 0.0);
  // Merahnya senja memudar menjauhi matahari.
  float away = light.dusk * (1.0 - towardSun * towardSun * towardSun) * 1.3;
  vec3 horizon = mix(light.horizon, light.zenith * 1.5, clamp(away, 0.0, 0.85));
  vec3 color = mix(horizon, light.zenith, 1.0 - exp(-height * 3.6));
  float nearHorizon = exp(-height * 5.0);
  color += light.glow * (0.42 * pow(towardSun, 7.0) * (0.25 + nearHorizon * light.dusk) + 0.50 * pow(towardSun, 90.0));
  return color;
}

// Warna awan di rgb, tebalnya di a.
// softness melembutkan tepinya, untuk pantulan di air.
vec4 clouds(vec3 direction, Light light, int layerCount, float softness) {
  if (direction.y <= 0.005) {
    return vec4(0.0);
  }
  vec2 position = direction.xz / (direction.y + 0.10) * vec2(0.75, 1.0) + vec2(cloudDrift, cloudDrift * 0.3);
  float bend = smoothNoise(position * 0.9 - cloudDrift * 0.7);
  float density = layeredNoise(position + bend * 0.6 + 40.0, layerCount);
  float needed = mix(0.62, 0.20, cloudiness);
  float thickness = smoothstep(needed - softness, needed + 0.17 + softness, density);
  // Sisi yang menghadap matahari lebih tipis, jadi lebih terang.
  vec2 sunSide = light.sun.xz * 0.22 - vec2(0.0, 0.10) * light.sun.y;
  float shade = layeredNoise(position + bend * 0.6 + 40.0 + sunSide, max(layerCount - 2, 2));
  float lit = clamp(0.55 + (density - shade) * 3.4, 0.0, 1.0);
  float towardSun = pow(max(dot(direction, light.sun), 0.0), 5.0);
  vec3 ambient = mix(light.horizon, light.zenith, 0.35) * 0.80 + 0.004;
  vec3 color = ambient * (0.50 + 0.40 * lit);
  color += light.glow * lit * (0.50 * light.day * (1.0 - light.dusk) + 0.90 * towardSun * light.dusk + 0.24 * light.dusk);
  // Tepi tipis di dekat matahari menyala.
  color += light.glow * towardSun * (1.0 - thickness) * 0.5;
  return vec4(color, thickness * smoothstep(0.0, 0.10, direction.y) * 0.94);
}

vec3 directionOf(vec2 pixel) {
  vec2 fromCenter = vec2(
    pixel.x - resolution.x * 0.5,
    resolution.y * HORIZON - pixel.y
  ) / resolution.y;
  return normalize(vec3(fromCenter, FOCAL_LENGTH));
}

vec3 toScreenColor(vec3 lightColor) {
  // Yang sangat terang dilembutkan, bukan dipotong.
  vec3 color = 1.0 - exp(-lightColor * 1.35);
  color = pow(color, vec3(1.0 / 1.9));
  color = mix(color, color * color * (3.0 - 2.0 * color), 0.45);
  float gray = dot(color, vec3(0.3, 0.59, 0.11));
  return max(mix(vec3(gray), color, 1.18), vec3(0.0));
}

float stars(vec3 direction, Light light) {
  float darkness = (1.0 - light.day) * (1.0 - light.dusk);
  if (darkness <= 0.0 || direction.y <= 0.0) {
    return 0.0;
  }
  vec2 position = direction.xy / direction.z * 70.0;
  vec2 cell = floor(position);
  float chance = latticeValue(cell + 200.0);
  if (chance < 0.80) {
    return 0.0;
  }
  vec2 center = vec2(0.2) + 0.6 * vec2(latticeValue(cell + 431.0), latticeValue(cell + 877.0));
  float size = 0.05 + 0.10 * pow((chance - 0.80) * 5.0, 6.0);
  float speed = 0.6 + floor(latticeValue(cell + 53.0) * 12.0) * 0.1;
  float twinkle = 0.75 + 0.25 * sin(waveTime * speed + chance * 900.0);
  float dotLight = 1.0 - smoothstep(size * 0.3, size, distance(position - cell, center));
  return dotLight * twinkle * darkness * smoothstep(0.02, 0.25, direction.y);
}

// Jarak ke pusat matahari atau bulan di bidang layar, supaya tetap bulat di tepi layar.
float discDistance(vec3 direction, vec3 body) {
  return distance(direction.xy / direction.z, body.xy / body.z);
}

vec3 moonLight(vec3 direction, Light light) {
  float closeness = dot(direction, light.moon);
  float edge = 1.0 - smoothstep(0.0235, 0.0250, discDistance(direction, light.moon));
  float marks = 0.72 + 0.28 * smoothNoise((direction.xy / direction.z - light.moon.xy / light.moon.z) * 110.0 + 31.0);
  float halo = 0.10 * pow(max(closeness, 0.0), 900.0) + 0.05 * pow(max(closeness, 0.0), 60.0);
  return light.moonlight * (vec3(0.95, 0.93, 0.84) * edge * marks + vec3(0.55, 0.68, 0.95) * halo);
}

vec3 wholeSky(vec3 direction, Light light) {
  vec3 color = clearSky(direction, light);
  color += vec3(0.85, 0.90, 1.0) * stars(direction, light);
  color += moonLight(direction, light);
  color += light.glow * 5.0 * (1.0 - smoothstep(0.0225, 0.0260, discDistance(direction, light.sun)));
  vec4 cloud = clouds(direction, light, 5, 0.0);
  return mix(color, cloud.rgb, cloud.a);
}

const float CAMERA_HEIGHT = 4.2;
const float TALLEST_WAVE = 0.95;
// Arah (xy), jumlah gelombang per meter (z), dan kecepatan (w) tiap gelombang, dihitung dari
// rumus ombak laut dalam: kecepatan = akar(9,8 × z), dibulatkan ke kelipatan 0,01.
const vec4 WAVES[14] = vec4[14](
  vec4(0.21901, 0.97572, 0.34000, 1.83),
  vec4(-0.91775, -0.39715, 0.45220, 2.11),
  vec4(0.98671, -0.16246, 0.60143, 2.43),
  vec4(-0.93420, 0.35674, 0.79990, 2.80),
  vec4(0.98078, -0.19511, 1.06386, 3.23),
  vec4(-0.94207, -0.33541, 1.41494, 3.72),
  vec4(0.31490, 0.94912, 1.88187, 4.29),
  vec4(0.81807, -0.57511, 2.50288, 4.95),
  vec4(-0.50995, -0.86020, 3.32883, 5.71),
  vec4(-0.99617, 0.08741, 4.42735, 6.59),
  vec4(-0.66694, 0.74511, 5.88837, 7.60),
  vec4(-0.33999, 0.94043, 7.83154, 8.76),
  vec4(-0.32756, 0.94483, 10.41594, 10.10),
  vec4(-0.63695, 0.77090, 13.85320, 11.65)
);

struct Sea {
  float height;
  vec2 slope;
  // Kemiringan gelombang yang terlalu kecil untuk satu piksel; menyebarkan kilau cahaya.
  float roughness;
};

// Jumlah gelombang ke berbagai arah. footprint adalah lebar satu piksel di air: gelombang yang
// lebih kecil tidak digambar, supaya kejauhannya tidak berkelip.
Sea seaAt(vec2 start, int waveCount, float footprint) {
  Sea sea = Sea(0.0, vec2(0.0), 0.0);
  vec2 position = start;
  float steepness = 0.20;
  for (int wave = 0; wave < waveCount; wave++) {
    vec4 shape = WAVES[wave];
    vec2 direction = shape.xy;
    float waveNumber = shape.z;
    float phase = dot(position, direction) * waveNumber + waveTime * shape.w + float(wave) * 2.4;
    // Puncaknya lancip dan lembahnya landai, seperti ombak asli.
    float crest = exp(sin(phase) - 1.0);
    float rise = crest * cos(phase);
    float visible = 1.0 - smoothstep(0.15, 0.9, footprint * waveNumber);
    float height = steepness / waveNumber;
    sea.height += (crest - 0.47) * height * visible;
    sea.slope += direction * rise * steepness * visible;
    sea.roughness += steepness * steepness * 0.18 * (1.0 - visible);
    // Gelombang kecil terdorong ke puncak gelombang besar.
    position -= direction * rise * height * 0.55;
    steepness *= 0.925;
  }
  sea.height *= waveHeight;
  sea.slope *= waveHeight;
  sea.roughness *= waveHeight * waveHeight;
  return sea;
}

float heightAboveSea(vec3 direction, float travelled) {
  vec3 place = direction * travelled;
  return CAMERA_HEIGHT + place.y - seaAt(place.xz, 5, travelled * 0.003).height;
}

// Jarak ke permukaan air di arah ini.
float distanceToSea(vec3 direction) {
  float highest = TALLEST_WAVE * waveHeight;
  float flatDistance = CAMERA_HEIGHT / -direction.y;
  if (flatDistance > 160.0) {
    return flatDistance;
  }
  float near = max(CAMERA_HEIGHT - highest, 0.2) / -direction.y;
  float far = (CAMERA_HEIGHT + highest) / -direction.y;
  float stepLength = (far - near) / 9.0;
  // Tinggi sinar di atas air, di titik sebelum dan sesudah permukaannya.
  float nearGap = highest;
  float farGap = -highest;
  for (int i = 1; i < 9; i++) {
    float travelled = near + stepLength;
    float gap = heightAboveSea(direction, travelled);
    if (gap < 0.0) {
      far = travelled;
      farGap = gap;
      break;
    }
    near = travelled;
    nearGap = gap;
  }
  // Tebak perpotongannya dengan garis lurus, dua kali.
  for (int i = 0; i < 2; i++) {
    float guess = mix(near, far, nearGap / (nearGap - farGap));
    float gap = heightAboveSea(direction, guess);
    if (gap < 0.0) {
      far = guess;
      farGap = gap;
    } else {
      near = guess;
      nearGap = gap;
    }
  }
  return mix(near, far, nearGap / (nearGap - farGap));
}

vec3 seaColor(vec3 direction, Light light) {
  float travelled = distanceToSea(direction);
  vec2 place = direction.xz * travelled;
  float pixelSize = travelled / (resolution.y * FOCAL_LENGTH);
  float footprint = pixelSize / sqrt(max(-direction.y, 0.02));
  Sea sea = seaAt(place, 14, footprint);
  vec3 normal = normalize(vec3(-sea.slope.x, 1.0, -sea.slope.y));
  float facing = max(dot(normal, -direction), 0.02);
  float mirror = 0.02 + 0.98 * pow(1.0 - facing, 5.0) / (1.0 + 6.0 * sea.roughness);
  vec3 reflected = reflect(direction, normal);
  reflected.y = abs(reflected.y) + 0.03 + sea.roughness * 0.5;
  reflected = normalize(reflected);
  vec3 reflection = clearSky(reflected, light);
  // Dilihat lebih tinggi: awan di dekat cakrawala terlalu rapat dan pantulannya berbintik.
  vec4 cloud = clouds(normalize(reflected + vec3(0.0, 0.28, 0.0)), light, 2, 0.12);
  reflection = mix(reflection, cloud.rgb, cloud.a * 0.8);

  vec3 skyLight = mix(light.horizon, light.zenith, 0.5);
  vec3 deep = vec3(0.010, 0.060, 0.085) * (0.15 + 2.2 * skyLight);
  // Cahaya yang menembus puncak ombak.
  float thin = clamp(sea.height * 0.55 + 0.35, 0.0, 1.0);
  vec3 glowThrough = vec3(0.02, 0.17, 0.15) * thin * thin * (skyLight * 1.4 + light.glow * 0.25 * (1.0 - light.dusk * 0.7));
  vec3 color = mix(deep + glowThrough, reflection, clamp(mirror, 0.0, 1.0));

  // Makin jauh, kilaunya makin menyebar karena ombak kecilnya menyatu.
  float sharpness = mix(420.0, 60.0, clamp(sea.roughness * 9.0, 0.0, 1.0));
  float sunKiss = pow(max(dot(reflected, light.sun), 0.0), sharpness);
  float moonKiss = pow(max(dot(reflected, light.moon), 0.0), sharpness * 0.6);
  color += light.glow * sunKiss * mix(3.4, 2.2, light.dusk) * (1.0 - smoothstep(0.55, 0.8, light.sun.y));
  color += vec3(0.55, 0.66, 0.85) * moonKiss * 0.9 * light.moonlight;

  float haze = 1.0 - exp(-pow(travelled / 900.0, 1.3));
  vec3 farColor = clearSky(normalize(vec3(direction.x, 0.0, direction.z)), light);
  return mix(color, farColor, haze);
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y);
  vec3 direction = directionOf(pixel);
  Light light = lightAt(solarHour);
  vec3 color = direction.y > 0.0 ? wholeSky(direction, light) : seaColor(direction, light);
  float dither = latticeValue(pixel) - 0.5;
  result = vec4(toScreenColor(color) + dither / 255.0, 1.0);
}`;

const NOISE_SIZE = 256;

/** Sama dengan `latticeValue` di shader, dihitung sekali supaya tiap frame tinggal membaca. */
function createNoise() {
  return Uint8Array.from({ length: NOISE_SIZE * NOISE_SIZE }, (_, index) => {
    const x = index % NOISE_SIZE;
    const y = Math.floor(index / NOISE_SIZE);
    let mixed = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) >>> 0;
    mixed = Math.imul(mixed ^ (mixed >>> 13), 1274126177) >>> 0;
    return ((mixed ^ (mixed >>> 16)) & 65535) >>> 8;
  });
}

/** `null` kalau browser menolak shadernya. `hour` 0 sampai 24. */
export function compileOcean(gl: WebGL2RenderingContext) {
  const program = createScreenProgram(gl, fragmentSource);
  if (!program) return null;
  const noise = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, noise);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texImage2D(
    gl.TEXTURE_2D, 0, gl.R8, NOISE_SIZE, NOISE_SIZE, 0, gl.RED, gl.UNSIGNED_BYTE, createNoise(),
  );
  const locate = (name: string) => gl.getUniformLocation(program, name);
  const resolution = locate("resolution");
  const waveTime = locate("waveTime");
  const cloudDrift = locate("cloudDrift");
  const solarHour = locate("solarHour");

  return (seconds: number, hour: number) => {
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, noise);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform2f(resolution, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform1f(waveTime, seconds);
    gl.uniform1f(cloudDrift, seconds * 0.012);
    gl.uniform1f(solarHour, hour);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
