/* The look of the scenes: solid things in a bright studio. One lamp with soft shadows, light from the whole ceiling, and reflections of the lamps. */

const PLACE = /* glsl */ `
layout(location=0) in vec4 a;
layout(location=1) in vec4 b;
layout(location=2) in vec4 m0;
layout(location=3) in vec4 m1;
layout(location=4) in vec4 m2;
layout(location=5) in vec4 par;
layout(location=6) in vec4 col;
layout(location=7) in vec4 mat;
layout(location=8) in vec4 uvr;
uniform int kind;

void place(out vec3 world, out vec3 nor, out vec3 loc, out vec3 ln) {
  if (kind == 3) {
    // a cable: the three rows hold four points
    vec3 p0 = m0.xyz, p1 = vec3(m0.w, m1.xy), p2 = vec3(m1.zw, m2.x), p3 = m2.yzw;
    float t = a.x * par.x, s = 1.0 - t;
    world = p0*s*s*s + p1*3.0*s*s*t + p2*3.0*s*t*t + p3*t*t*t;
    vec3 d = normalize((p1-p0)*s*s + (p2-p1)*2.0*s*t + (p3-p2)*t*t + vec3(1e-5));
    vec3 x = normalize(cross(d, abs(d.y) > 0.95 ? vec3(1,0,0) : vec3(0,1,0)));
    nor = x*a.y + cross(x, d)*a.z;
    world += nor * par.w;
    loc = vec3(t, a.yz); ln = nor;
    return;
  }
  if (kind == 0) {
    ln = a.xyz;
    loc = b.xyz * (par.xyz - par.w) + a.xyz * par.w;
  } else if (kind == 1) {
    ln = a.xyz;
    vec2 out_ = b.zw;
    float y = b.y * (par.y - par.w) + a.y * par.w;
    float r = b.x > 0.5 ? (par.x - par.w) + length(a.xz) * par.w : 0.0;
    float k = mix(1.0, par.z, y / par.y * 0.5 + 0.5);
    loc = vec3(out_.x * r * k, y, out_.y * r * k);
    float slope = par.x * (1.0 - par.z) / (2.0 * par.y);
    ln = normalize(ln + vec3(0, length(a.xz) * slope, 0));
  } else {
    float q = a.x * par.y * 6.2831853;
    vec3 d = vec3(cos(q), 0, -sin(q));
    ln = d * a.y + vec3(0, a.z, 0);
    loc = d * par.x + ln * par.w;
  }
  world = vec3(dot(m0, vec4(loc,1)), dot(m1, vec4(loc,1)), dot(m2, vec4(loc,1)));
  vec3 cx = vec3(m0.x,m1.x,m2.x), cy = vec3(m0.y,m1.y,m2.y), cz = vec3(m0.z,m1.z,m2.z);
  nor = normalize(cross(cy,cz)*ln.x + cross(cz,cx)*ln.y + cross(cx,cy)*ln.z + vec3(1e-7));
}`;

export const SHADOW_VS = /* glsl */ `#version 300 es
precision highp float;
${PLACE}
uniform mat4 cam;
void main() {
  vec3 w, n, l, ln;
  place(w, n, l, ln);
  gl_Position = cam * vec4(w, 1);
}`;
export const SHADOW_FS = /* glsl */ `#version 300 es
precision highp float;
void main() {}`;

export const SOLID_VS = /* glsl */ `#version 300 es
precision highp float;
${PLACE}
uniform mat4 cam;
out vec3 vW; out vec3 vN; out vec3 vL; out vec3 vLn;
flat out vec4 vCol; flat out vec4 vMat; flat out vec4 vUv; flat out vec4 vPar;
void main() {
  place(vW, vN, vL, vLn);
  vCol = col; vMat = mat; vUv = uvr; vPar = par;
  gl_Position = cam * vec4(vW, 1);
}`;

const LIGHT = /* glsl */ `
#define SKY 12
uniform highp sampler2DShadow keyMap;
uniform highp sampler2D keyDepth;
uniform highp sampler2DArrayShadow skyMap;
uniform mat4 keyCam;
uniform mat4 skyCam[SKY];
uniform vec3 skyDir[SKY];
uniform vec3 keyDir;
uniform vec3 eye;
uniform vec3 paper;   // the page colour, which the room takes on
uniform float reach;  // half the width the lamps cover

float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

float keyLight(vec3 w, vec3 n) {
  vec3 q = (keyCam * vec4(w + n * 0.035, 1)).xyz * 0.5 + 0.5;
  if (any(lessThan(q, vec3(0))) || any(greaterThan(q, vec3(1)))) return 1.0;
  float spin = ign(gl_FragCoord.xy) * 6.2831853;
  // how far away is whatever blocks the lamp: near means a crisp edge, far a soft one
  float gap = 0.0, hits = 0.0;
  for (int i = 0; i < 6; i++) {
    float r = sqrt((float(i) + 0.5) / 6.0) * 0.03, t = float(i) * 2.399963 + spin;
    float d = texture(keyDepth, q.xy + vec2(cos(t), sin(t)) * r).r;
    if (d < q.z - 0.002) { gap += q.z - d; hits += 1.0; }
  }
  if (hits < 0.5) return 1.0;
  float wide = clamp(gap / hits * 0.34, 0.0016, 0.026);
  float lit = 0.0;
  for (int i = 0; i < 14; i++) {
    float r = sqrt((float(i) + 0.5) / 14.0) * wide, t = float(i) * 2.399963 + spin;
    lit += texture(keyMap, vec3(q.xy + vec2(cos(t), sin(t)) * r, q.z - 0.0012));
  }
  return lit / 14.0;
}

vec3 ceiling(vec3 d) {
  float up = d.y * 0.5 + 0.5;
  vec3 c = mix(paper * 0.72, vec3(1.0, 1.0, 1.02), smoothstep(0.35, 1.0, up));
  return c;
}

/** light from every side of the room, each side with its own shadow. w: how open the place is */
vec4 roomLight(vec3 w, vec3 n) {
  float spin = ign(gl_FragCoord.xy + 17.3) * 6.2831853;
  vec3 sum = vec3(0); float open = 0.0, all = 0.0;
  for (int i = 0; i < SKY; i++) {
    float c = dot(n, skyDir[i]);
    float k = max(c, 0.0);
    all += k;
    if (k <= 0.0) continue;
    vec3 q = (skyCam[i] * vec4(w + n * 0.05, 1)).xyz * 0.5 + 0.5;
    float t = spin + float(i) * 2.4;
    vec2 o = vec2(cos(t), sin(t)) * 0.022;
    vec2 o2 = vec2(-o.y, o.x) * 0.6;
    float lit = 0.25 * (texture(skyMap, vec4(q.xy + o, float(i), q.z - 0.004)) + texture(skyMap, vec4(q.xy - o, float(i), q.z - 0.004)) + texture(skyMap, vec4(q.xy + o2, float(i), q.z - 0.004)) + texture(skyMap, vec4(q.xy - o2, float(i), q.z - 0.004)));
    sum += ceiling(skyDir[i]) * k * lit; open += k * lit;
  }
  return vec4(sum / 3.4, all > 0.0 ? open / all : 1.0);
}

/** what a shiny thing mirrors: the bright room, two lamp panels and the floor */
vec3 mirror(vec3 d, float rough) {
  float s = 0.03 + rough * 0.55;
  vec3 c = mix(paper * 0.5, paper * 0.95, smoothstep(-0.25 - s, 0.1 + s, d.y));
  c = mix(c, vec3(0.86), smoothstep(0.2, 1.0, d.y) * 0.7);
  c *= 1.0 - 0.38 * smoothstep(0.24 + s, 0.0, abs(d.y - 0.12)) * (1.0 - rough);
  vec3 a = normalize(vec3(-0.75, 0.62, 0.42)), b = normalize(vec3(0.85, 0.34, 0.25));
  vec2 qa = vec2(dot(d, normalize(cross(a, vec3(0,1,0)))), dot(d, normalize(cross(cross(a, vec3(0,1,0)), a))));
  vec2 qb = vec2(dot(d, normalize(cross(b, vec3(0,1,0)))), dot(d, normalize(cross(cross(b, vec3(0,1,0)), b))));
  float pa = smoothstep(0.34 + s, 0.34 - s, abs(qa.x)) * smoothstep(0.26 + s, 0.26 - s, abs(qa.y)) * step(0.0, dot(d, a));
  float pb = smoothstep(0.1 + s, 0.1 - s, abs(qb.x)) * smoothstep(0.42 + s, 0.42 - s, abs(qb.y)) * step(0.0, dot(d, b));
  return c + vec3(3.4) * pa / (1.0 + rough * 5.0) + vec3(1.9) * pb / (1.0 + rough * 5.0);
}

vec3 film(vec3 c) { c *= 0.88; return clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0); }
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
`;

export const SOLID_FS = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArrayShadow;
${LIGHT}
uniform sampler2D ink;  // words and screens, drawn once per theme
uniform int kind;
in vec3 vW; in vec3 vN; in vec3 vL; in vec3 vLn;
flat in vec4 vCol; flat in vec4 vMat; flat in vec4 vUv; flat in vec4 vPar;
out vec4 o;

float h1(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h1(i), h1(i+vec3(1,0,0)), f.x), mix(h1(i+vec3(0,1,0)), h1(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(h1(i+vec3(0,0,1)), h1(i+vec3(1,0,1)), f.x), mix(h1(i+vec3(0,1,1)), h1(i+vec3(1,1,1)), f.x), f.y), f.z);
}
float ggx(float nh, float r) { float q = r*r; q *= q; float d = nh*nh*(q-1.0)+1.0; return q / (3.14159*d*d); }
float vis(float nl, float nv, float r) { float k = r*r*0.5; return 0.25 / ((nl*(1.0-k)+k)*(nv*(1.0-k)+k)); }

void main() {
  vec3 n = normalize(vN), v = normalize(eye - vW);
  if (dot(n, v) < 0.0 && kind != 0) n = normalize(n - v * dot(n, v) * 1.02);
  vec3 base = vCol.rgb; float rough = vCol.a, metal = vMat.x, glow = vMat.y, coat = fract(vMat.z), clear = vMat.w;
  int grain = int(floor(vMat.z));
  if (grain == 1) { // wood: rings cut lengthways, darker along the lines
    vec3 p = vL * vec3(0.9, 5.0, 5.0) + 3.0;
    float g = noise(p + noise(p * 1.7) * 1.4), l = noise(vL * vec3(3.0, 60.0, 60.0));
    base *= mix(0.72, 1.12, g) * mix(0.9, 1.05, l); rough += 0.1 * (1.0 - g);
  } else if (grain == 2) { // cast stone or paper
    float g = noise(vL * 26.0) * 0.6 + noise(vL * 70.0) * 0.4;
    base *= mix(0.93, 1.05, g); n = normalize(n + (vec3(noise(vL*60.0), noise(vL*60.0+9.0), noise(vL*60.0+21.0)) - 0.5) * 0.09);
  } else if (grain == 3) { // brushed metal
    float g = noise(vL * vec3(4.0, 160.0, 160.0));
    rough = clamp(rough + (g - 0.5) * 0.22, 0.05, 1.0); base *= mix(0.93, 1.05, g);
  }
  if (vUv.z > 0.0) { // a picture on the front of a box or the top of a disc
    vec2 q; float on;
    if (kind == 0) { q = vL.xy / vPar.xy; on = smoothstep(0.8, 0.96, vLn.z); }
    else { q = vec2(vL.x, -vL.z) / vPar.x; on = smoothstep(0.8, 0.96, vLn.y); }
    q = q * 0.5 + 0.5;
    vec4 t = texture(ink, vUv.xy + vec2(q.x, 1.0 - q.y) * vUv.zw);
    float k = t.a * on;
    base = mix(base, pow(t.rgb / max(t.a, 1e-3), vec3(2.2)), k);
    metal *= 1.0 - k; glow *= on; 
  }
  float nv = max(dot(n, v), 1e-3);
  float key = keyLight(vW, n) * step(0.0, dot(n, keyDir));
  vec4 room = roomLight(vW, n);
  float open = room.w;
  // light thrown back up by the floor
  vec3 floorUp = paper * 0.42 * (0.5 - 0.5 * n.y) * mix(0.35, 1.0, clamp(vW.y * 0.9, 0.0, 1.0)) * mix(0.5, 1.0, open);
  base = min(base, vec3(0.8));
  vec3 dif = base * (1.0 - metal);
  vec3 f0 = mix(vec3(0.04), base, metal);
  vec3 h = normalize(v + keyDir);
  float nl = max(dot(n, keyDir), 0.0), nh = max(dot(n, h), 0.0), vh = max(dot(v, h), 0.0);
  vec3 lampC = vec3(2.5, 2.42, 2.3);
  vec3 F = f0 + (1.0 - f0) * pow(1.0 - vh, 5.0);
  vec3 c = dif * (lampC * nl * key * 0.56 + room.rgb * 0.62 + floorUp * 0.8);
  c += F * ggx(nh, max(rough, 0.09)) * vis(nl, nv, rough) * lampC * nl * key;
  vec3 r = reflect(-v, n);
  float so = clamp(pow(nv + open, exp2(-6.0 * rough - 1.0)) - 1.0 + open, 0.0, 1.0) * mix(0.55, 1.0, key);
  vec3 Fe = f0 + (max(vec3(1.0 - rough), f0) - f0) * pow(1.0 - nv, 5.0);
  float env = mix(1.0, 0.72, rough);
  c += mirror(r, rough) * Fe * so * env;
  if (coat > 0.0) { // a thin clear glaze on top
    float fc = coat * (0.04 + 0.96 * pow(1.0 - nv, 5.0));
    c = c * (1.0 - fc) + mirror(r, 0.03) * fc * so + coat * 0.04 * ggx(nh, 0.12) * vis(nl, nv, 0.12) * lampC * nl * key;
  }
  c = mix(c, base * 1.15 + mirror(r, 0.05) * 0.05, glow);
  float al = 1.0;
  if (clear > 0.0) {
    float fr = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
    vec3 g = mix(mirror(r, 0.04), vec3(1.25), 0.65) * fr + ggx(nh, 0.1) * vis(nl, nv, 0.1) * 0.04 * lampC * key * nl;
    al = clamp(mix(1.0 - clear, 1.0, fr) , 0.0, 1.0);
    c = base * (room.rgb * 0.8 + 0.2) * (1.0 - clear) + g;
    c /= max(al, 0.05);
  }
  c = srgb(film(c)) + (ign(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c * al, al);
}`;

/** The floor is the page itself: only the shadow is drawn. */
export const FLOOR_VS = /* glsl */ `#version 300 es
precision highp float;
uniform mat4 cam;
uniform float reach;
out vec3 vW;
void main() {
  vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vW = vec3(p.x, 0, p.y) * reach * 1.6;
  gl_Position = cam * vec4(vW, 1);
}`;
export const FLOOR_FS = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArrayShadow;
${LIGHT}
uniform vec3 shade;
in vec3 vW;
out vec4 o;
void main() {
  vec3 n = vec3(0, 1, 0);
  float key = keyLight(vW, n), open = roomLight(vW, n).w;
  float dark = 1.0 - (0.42 * key + 0.58 * open);
  float al = dark * 0.8 * smoothstep(reach * 1.05, reach * 0.55, length(vW.xz));
  al += (ign(gl_FragCoord.xy) - 0.5) / 255.0 * step(0.004, al);
  o = vec4(shade * al, al);
}`;
