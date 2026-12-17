/**
 * Draws an ink drawing from its map file (R ink, G disc, B figure) in the four colours of the page.
 * Pointer and scroll speed smear the rows sideways and leave flat echoes behind the figure.
 * The map files come from matte.py; nothing here knows about React.
 */
export type Art = "key" | "close" | "reach" | "draw" | "crew" | "eyes" | "move";

const VERTEX = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}`;
const FRAGMENT = `precision highp float;varying vec2 v;uniform sampler2D map;uniform vec4 rect;uniform vec3 pale,ink,disc;
uniform float amp,dir,py,time;
float h(float n){return fract(sin(n*91.7)*43758.5);}
float h2(vec2 n){return fract(sin(dot(n,vec2(12.9,78.2)))*43758.5);}
vec3 look(vec2 u){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec3(0.);return texture2D(map,u).rgb;}
void main(){
 float row=floor(v.y*150.)/150.;
 float near=exp(-pow((row-py)*3.2,2.));
 float d=amp*dir*(near*.16+.05)*(.35+.9*h(row*57.+floor(time*14.)));
 vec2 b=floor(v*vec2(30.,17.));
 if(h2(b+floor(time*9.))>1.-.16*amp)d+=.09*amp*(h2(b)-.5);
 vec2 u=(v-rect.xy)/rect.zw;
 vec2 o=vec2(d/rect.z,0.);
 vec3 m=smoothstep(.22,.78,look(u+o)); // the map is a lossy file: cut the colour bleed at its edges
 vec4 c=vec4(0.);
 for(int i=3;i>0;i--){float k=float(i);float e=look(u+o*(1.+k*.7)+vec2(dir*amp*k*.05,0.)).b;e=smoothstep(.22,.78,e);vec3 ec=i==2?pale:(i==3?ink:disc);c=mix(c,vec4(ec,1.),e*step(.02,amp));}
 c=mix(c,vec4(pale,1.),m.b);
 c=mix(c,vec4(ink,1.),m.r*step(.02,m.b));
 gl_FragColor=vec4(c.rgb*c.a,c.a);
}`;

/** fx: focus point in the drawing. x: where it lands on the canvas. s: drawing height / canvas height. m*: the same on phones. edge: the drawing is cut at its right side, so it must reach the canvas edge. */
const FIT: Record<Art, { fx: number; x: number; s: number; mx: number; ms: number; strip?: boolean; edge?: boolean }> = {
  key: { fx: 0.7, x: 0.755, s: 1, mx: 0.55, ms: 0.62 },
  reach: { fx: 0.7, x: 0.72, s: 1, mx: 0.55, ms: 0.66 },
  crew: { fx: 0.7, x: 0.7, s: 1, mx: 0.52, ms: 0.6, edge: true },
  draw: { fx: 0.7, x: 0.72, s: 1, mx: 0.55, ms: 0.66 },
  move: { fx: 0.7, x: 0.7, s: 1, mx: 0.55, ms: 0.66, edge: true },
  close: { fx: 0.68, x: 0.73, s: 0.94, mx: 0.55, ms: 0.62, edge: true },
  eyes: { fx: 0.5, x: 0.5, s: 0, mx: 0.5, ms: 0, strip: true },
};

/** Drawings that also have a loop, as a video in the same map colours. */
const LOOPS: Art[] = ["key", "move", "close", "draw", "crew", "reach", "eyes"];
const loopOf = (art: Art) => `/ink/c-${art}.mp4`;
/** Fetch a loop before it is needed, so it plays at once. */
export const warm = (art: Art) => void (!calm() && fetch(loopOf(art)).catch(() => {}));

const COLOURS = ["pale", "ink", "disc"] as const;
const toRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.trim().slice(i, i + 2), 16) / 255);

/** True when nothing on the page should move: reduced motion or Recruiter view. */
export const calm = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("plain");

const stages = new Set<Stage>();
/** Repaint every drawing, for example after the page colours changed. */
export const repaint = () => stages.forEach((s) => s.kick());
/** Smear every drawing, for example while the page scrolls fast. */
export const smear = (amount: number) => stages.forEach((s) => s.push(amount));

export class Stage {
  private gl: WebGLRenderingContext | null;
  private at: Record<string, WebGLUniformLocation | null> = {};
  private colours: number[][] | null = null;
  private frame = 0;
  private last = 0;
  private start = performance.now();
  private ratio = 1;
  private ready = false;
  private amp = 1;
  private dir = -1;
  private py = 0.4;
  private watch: ResizeObserver;
  private film: HTMLVideoElement | null = null;
  private seen: IntersectionObserver | null = null;

  constructor(
    private canvas: HTMLCanvasElement,
    private art: Art,
    private onFail: (failed: boolean) => void,
    private still = false,
  ) {
    this.watch = new ResizeObserver(() => this.kick());
    this.gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
    if (!this.gl) {
      onFail(true);
      return;
    }
    canvas.addEventListener("webglcontextlost", this.lost);
    canvas.addEventListener("webglcontextrestored", this.begin);
    stages.add(this);
    if (calm()) this.amp = 0;
    this.begin();
  }

  private begin = () => {
    if (!this.gl || this.gl.isContextLost() || !this.program(this.gl)) return this.onFail(true);
    const image = new Image();
    image.onload = () => this.load(image);
    image.onerror = () => this.onFail(true);
    image.src = `/ink/m-${this.art}.webp`;
  };

  /** The browser can take the context away at any time. A dead canvas is opaque, so hide it until it is back. */
  private lost = (e: Event) => {
    e.preventDefault();
    this.ready = false;
    this.onFail(true);
  };

  private program(gl: WebGLRenderingContext) {
    const program = gl.createProgram();
    for (const [kind, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(kind)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    for (const name of ["rect", "amp", "dir", "py", "time", ...COLOURS]) this.at[name] = gl.getUniformLocation(program, name);
    return true;
  }

  private load(image: HTMLImageElement) {
    const gl = this.gl;
    if (!gl || !stages.has(this)) return;
    this.ratio = image.width / image.height;
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    this.ready = true;
    this.onFail(false);
    this.watch.observe(this.canvas);
    this.kick();
    if (!this.still && LOOPS.includes(this.art) && !this.film) this.roll(gl);
  }

  /** Play the loop of this drawing into its texture while it is on screen. Its first frame is the still drawing. */
  private roll(gl: WebGLRenderingContext) {
    const film = (this.film = document.createElement("video"));
    film.muted = film.loop = film.playsInline = true;
    film.preload = "none";
    const next = () => {
      if (!this.ready || film.paused) return;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, film);
      this.ratio = film.videoWidth / film.videoHeight;
      this.kick();
      film.requestVideoFrameCallback(next);
    };
    if (!film.requestVideoFrameCallback) return;
    film.onplaying = () => film.requestVideoFrameCallback(next);
    this.seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || calm()) return film.pause();
      if (!film.src) film.src = loopOf(this.art);
      film.play().catch(() => {}); // refused by the browser: the still drawing stays
    });
    this.seen.observe(this.canvas);
  }

  /** One smear in the other direction, at a random height. */
  hit(amount = 0.7) {
    if (!calm()) {
      this.amp = Math.max(this.amp, amount);
      this.dir *= -1;
      this.py = 0.25 + Math.random() * 0.5;
    }
    this.kick();
  }

  /** Add speed: from -1 to 1, the sign is the direction. */
  push(amount: number, py = this.py) {
    if (calm() || Math.abs(amount) < 0.004) return;
    this.dir = amount > 0 ? -1 : 1;
    this.py = py;
    this.amp = Math.min(0.8, this.amp + Math.abs(amount));
    this.kick();
  }

  kick() {
    if (this.ready && !this.frame) this.frame = requestAnimationFrame(() => this.draw());
  }

  private draw() {
    this.frame = 0;
    const { gl, canvas, at, art } = this;
    const density = Math.min(devicePixelRatio || 1, 1.5);
    const W = Math.round(canvas.clientWidth * density);
    const H = Math.round(canvas.clientHeight * density);
    if (!gl || !W || !H) return;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    const style = getComputedStyle(canvas);
    const want = COLOURS.map((name) => toRgb(style.getPropertyValue(`--t${name}`) || "#000000"));
    let busy = this.amp > 0.004;
    if (!this.colours || calm()) this.colours = want;
    else
      this.colours = this.colours.map((colour, i) =>
        colour.map((channel, j) => {
          const next = channel + (want[i][j] - channel) * 0.16;
          if (Math.abs(next - want[i][j]) > 0.003) busy = true;
          return next;
        }),
      );

    const fit = FIT[art];
    const small = canvas.clientWidth < 768;
    const height = fit.strip ? Math.max(1, W / this.ratio / H) : small ? fit.ms : fit.s;
    const width = (height * H * this.ratio) / W;
    const wish = (small ? fit.mx : fit.x) - fit.fx * width;
    const left = fit.edge ? Math.max(wish, 1 - width) : wish;
    const top = fit.strip ? 0.5 - 0.5 * height : 1 - height;

    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform4f(at.rect, left, top, width, height);
    COLOURS.forEach((name, i) => gl.uniform3fv(at[name], this.colours![i]));
    gl.uniform1f(at.amp, busy && this.amp > 0.004 ? this.amp : 0);
    gl.uniform1f(at.dir, this.dir);
    gl.uniform1f(at.py, this.py);
    const now = performance.now();
    gl.uniform1f(at.time, (now - this.start) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const step = this.last ? Math.min(0.1, (now - this.last) / 1000) : 0;
    this.amp *= Math.exp(-step * 4);
    this.last = busy ? now : 0;
    if (busy) this.kick();
    else this.amp = 0;
  }

  end() {
    cancelAnimationFrame(this.frame);
    stages.delete(this);
    this.ready = false;
    this.watch.disconnect();
    this.seen?.disconnect();
    this.film?.pause();
    // Browsers keep about 16 contexts and drop the oldest, which could be the hero: give this one back.
    setTimeout(() => !this.canvas.isConnected && this.gl?.getExtension("WEBGL_lose_context")?.loseContext());
    this.canvas.removeEventListener("webglcontextlost", this.lost);
    this.canvas.removeEventListener("webglcontextrestored", this.begin);
  }
}
