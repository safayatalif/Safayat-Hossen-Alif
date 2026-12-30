import { mul } from "./math";
import type { Mesh } from "./mesh";
import type { Palette } from "./palette";
import { sunOf, type Frame } from "./scene";
import { DEPTH_FS, DEPTH_VS, FLOOR_FS, FLOOR_VS, OBJECT_FS, OBJECT_VS } from "./shaders";

type Prog = { p: WebGLProgram; u: (n: string) => WebGLUniformLocation | null };
type Buf = { vao: WebGLVertexArrayObject; n: number };

/** Draws frames with WebGL2. One of these serves every scene on the page. */
export class Gpu {
  readonly canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext;
  private obj: Prog; private floor: Prog; private depth: Prog;
  private bufs = new WeakMap<Mesh, Buf>();
  private quad: WebGLVertexArrayObject;
  private map: WebGLTexture; private fb: WebGLFramebuffer;
  private raw: WebGLSampler; private cmp: WebGLSampler;
  private mapSize: number; private taps: number;
  lost = false;

  constructor(mapSize: number, taps: number) {
    this.mapSize = mapSize;
    this.taps = taps;
    this.canvas = document.createElement("canvas");
    const gl = this.canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: false });
    if (!gl) throw new Error("no webgl2");
    this.gl = gl;
    this.canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); this.lost = true; });
    this.obj = this.program(OBJECT_VS, OBJECT_FS);
    this.floor = this.program(FLOOR_VS, FLOOR_FS);
    this.depth = this.program(DEPTH_VS, DEPTH_FS);

    this.quad = gl.createVertexArray()!;
    gl.bindVertexArray(this.quad);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

    this.map = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.map);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, mapSize, mapSize);
    this.fb = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.map, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    const sampler = (filter: number, compare: boolean) => {
      const s = gl.createSampler()!;
      gl.samplerParameteri(s, gl.TEXTURE_MIN_FILTER, filter);
      gl.samplerParameteri(s, gl.TEXTURE_MAG_FILTER, filter);
      gl.samplerParameteri(s, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.samplerParameteri(s, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (compare) {
        gl.samplerParameteri(s, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
        gl.samplerParameteri(s, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
      }
      return s;
    };
    this.raw = sampler(gl.NEAREST, false);
    this.cmp = sampler(gl.LINEAR, true);
  }

  private program(vs: string, fs: string): Prog {
    const gl = this.gl, p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "shader");
    const seen = new Map<string, WebGLUniformLocation | null>();
    return { p, u: (n) => { if (!seen.has(n)) seen.set(n, gl.getUniformLocation(p, n)); return seen.get(n)!; } };
  }

  private buf(mesh: Mesh): Buf {
    let b = this.bufs.get(mesh);
    if (b) return b;
    const gl = this.gl, vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.v), gl.STATIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 1, 24]].forEach(([loc, n, off]) => {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 28, off);
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(mesh.i), gl.STATIC_DRAW);
    b = { vao, n: mesh.i.length };
    this.bufs.set(mesh, b);
    return b;
  }

  /** draws into the lower left w × h pixels of the hidden canvas */
  draw(f: Frame, pal: Palette, w: number, h: number) {
    const gl = this.gl;
    if (this.lost) return false;
    if (this.canvas.width < w || this.canvas.height < h) {
      this.canvas.width = Math.max(this.canvas.width, w);
      this.canvas.height = Math.max(this.canvas.height, h);
    }
    const sun = sunOf(f), vp = mul(f.proj, f.view), parts = f.parts.filter((p) => !p.hidden);

    // what the light sees
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb);
    gl.viewport(0, 0, this.mapSize, this.mapSize);
    gl.disable(gl.SCISSOR_TEST);
    gl.disable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.5, 2);
    gl.useProgram(this.depth.p);
    gl.uniformMatrix4fv(this.depth.u("uSun"), false, sun);
    for (const p of parts) {
      const b = this.buf(p.mesh);
      gl.bindVertexArray(b.vao);
      gl.uniformMatrix4fv(this.depth.u("uM"), false, p.m);
      gl.drawElements(gl.TRIANGLES, b.n, gl.UNSIGNED_INT, 0);
    }
    gl.disable(gl.POLYGON_OFFSET_FILL);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.map);
    gl.bindSampler(0, this.raw);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.map);
    gl.bindSampler(1, this.cmp);
    const soft = f.soft ?? 0.5;
    const common = (g: Prog) => {
      gl.useProgram(g.p);
      gl.uniformMatrix4fv(g.u("uVP"), false, vp);
      gl.uniformMatrix4fv(g.u("uSun"), false, sun);
      gl.uniform1i(g.u("uDepth"), 0);
      gl.uniform1i(g.u("uShade"), 1);
      gl.uniform4f(g.u("uSoft"), 1 / this.mapSize, 0.012 + soft * 0.03, 0.1 + soft * 0.45, this.taps);
    };

    // the shadows on the page
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    common(this.floor);
    gl.bindVertexArray(this.quad);
    for (const q of f.floors) {
      gl.uniformMatrix4fv(this.floor.u("uM"), false, q.m);
      gl.uniform4f(this.floor.u("uInk"), ...pal.ink, q.strength ?? 0.34);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    // the objects
    gl.depthMask(true);
    common(this.obj);
    const o = this.obj, tone = f.tone ?? [1.2, 0.56, 1];
    gl.uniform1f(o.u("uLift"), (f.around.r / this.mapSize) * 5);
    gl.uniform3f(o.u("uEye"), ...f.eye);
    gl.uniform3f(o.u("uKey"), ...unit(f.key));
    gl.uniform3f(o.u("uUp"), ...f.up);
    gl.uniform3f(o.u("uFront"), ...f.front);
    // the room takes a little of the page colour, as real rooms do
    const pp = pal.paper;
    gl.uniform3f(o.u("uSky"), 0.55 + pp[0] * 0.4, 0.55 + pp[1] * 0.42, 0.57 + pp[2] * 0.42);
    gl.uniform3f(o.u("uGround"), pp[0] * 0.42, pp[1] * 0.42, pp[2] * 0.42);
    gl.uniform4fv(o.u("uCol"), pal.col);
    gl.uniform4fv(o.u("uMat"), pal.mat);
    gl.uniform4f(o.u("uTone"), tone[0], tone[1], tone[2], 1);
    for (const p of parts) {
      const b = this.buf(p.mesh);
      gl.bindVertexArray(b.vao);
      gl.uniformMatrix4fv(o.u("uM"), false, p.m);
      gl.uniform4f(o.u("uTint"), ...(p.tint ?? [0, 0, 0, 0] as const));
      gl.drawElements(gl.TRIANGLES, b.n, gl.UNSIGNED_INT, 0);
    }
    gl.bindVertexArray(null);
    return true;
  }
}

const unit = (v: readonly [number, number, number]): [number, number, number] => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
