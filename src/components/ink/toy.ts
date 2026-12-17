/** The 3D figure of Tawan: poses, faces, turning and the flat ink shading. Loaded only when the figure is near the screen. */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { HiringTrack } from "@/data/projects";

type Turn = [x: number, y: number, z: number];
const FACES = ["smile", "serious", "shout"] as const;

/** Arms hang down at zero. The figure looks at +Z, its left hand is at +X. */
const POSES: Record<HiringTrack, { face: number; left: Turn; right: Turn; turn: number }> = {
  uxui: { face: 0, left: [0, 0, 0.12], right: [-1.35, 0, -0.1], turn: 0.35 },
  fullstack: { face: 1, left: [-1.05, 0, -0.12], right: [-1.05, 0, 0.12], turn: -0.45 },
  qa: { face: 2, left: [-1.5, 0, 0.5], right: [0.2, 0, -0.35], turn: -0.2 },
  ai: { face: 0, left: [0, 0, 2.35], right: [0, 0, -2.35], turn: 0.1 },
};

export class Toy {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(20, 1, 0.1, 20);
  private watch: ResizeObserver;
  private figure: THREE.Object3D;
  private parts: Record<"body" | "head" | "left" | "right", THREE.Object3D>;
  private faces: THREE.Object3D[];
  private pose = POSES.uxui;
  private face = 0;
  private turned = 0;
  private look = { x: 0, y: 0 };
  private hop = 0;
  private frame = 0;
  private last = 0;
  private trash: { dispose: () => void }[] = [];

  static async load(canvas: HTMLCanvasElement) {
    return new Toy(canvas, (await new GLTFLoader().loadAsync("/models/tawan.glb")).scene);
  }

  private constructor(
    private canvas: HTMLCanvasElement,
    figure: THREE.Object3D,
  ) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.figure = figure;
    const part = (name: string) => {
      const found = figure.getObjectByName(name);
      if (!found) throw new Error(`The figure has no part "${name}"`);
      return found;
    };
    this.parts = { body: part("body"), head: part("head"), left: part("arm_L"), right: part("arm_R") };
    this.faces = FACES.map((name) => part(`face_${name}`));
    this.ink();
    this.scene.add(figure, new THREE.AmbientLight("#ffffff", 1.15));
    const sun = new THREE.DirectionalLight("#ffffff", 2.3);
    sun.position.set(2.2, 3, 3);
    this.scene.add(sun);
    this.camera.position.set(0, 0.62, 3.7);
    this.camera.lookAt(0, 0.52, 0);
    this.figure.rotation.y = this.pose.turn;
    this.watch = new ResizeObserver(() => this.kick());
    this.watch.observe(canvas);
  }

  /** Flat steps of light like the painted shadows of the drawings, and an ink line: the same mesh, slightly larger, seen from inside. */
  private ink() {
    const steps = new THREE.DataTexture(new Uint8Array([120, 205, 255]), 3, 1, THREE.RedFormat);
    steps.needsUpdate = true;
    // black hair needs its own steps: nearly black, with a lighter band where the light falls, so the locks read
    const shine = new THREE.DataTexture(new Uint8Array([35, 70, 80, 235]), 4, 1, THREE.RedFormat);
    shine.needsUpdate = true;
    const line = new THREE.MeshBasicMaterial({ color: "#0d0a0b", side: THREE.BackSide });
    line.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed += normalize(normal) * 0.0045;");
    };
    const flat = new Map<THREE.Material, THREE.Material>();
    const meshes: THREE.Mesh[] = [];
    this.figure.traverse((o) => o instanceof THREE.Mesh && meshes.push(o));
    const onFace = new Set<THREE.Object3D>();
    this.faces.forEach((face) => face.traverse((o) => onFace.add(o)));
    for (const mesh of meshes) {
      const old = mesh.material as THREE.MeshStandardMaterial;
      if (!flat.has(old)) flat.set(old, new THREE.MeshToonMaterial({ color: /hair/i.test(old.name) ? "#38353b" : old.color, gradientMap: /hair/i.test(old.name) ? shine : steps }));
      mesh.material = flat.get(old)!;
      if (!onFace.has(mesh)) mesh.add(new THREE.Mesh(mesh.geometry, line));
      this.trash.push(mesh.geometry);
    }
    this.trash.push(steps, shine, line, ...flat.values());
  }

  /** Take the pose and the face that belong to a role. */
  act(role: HiringTrack) {
    this.pose = POSES[role];
    this.face = this.pose.face;
    this.turned = 0;
    this.kick();
  }

  /** Put on the next face, with a hop. */
  change() {
    this.face = (this.face + 1) % FACES.length;
    this.hop = 1;
    this.kick();
  }

  turn(by: number) {
    this.turned += by;
    this.kick();
  }

  /** Look at a point: -1 to 1 from the middle of the figure. */
  watchPoint(x: number, y: number) {
    this.look = { x: THREE.MathUtils.clamp(x, -1, 1), y: THREE.MathUtils.clamp(y, -1, 1) };
    this.kick();
  }

  private kick() {
    if (!this.frame) this.frame = requestAnimationFrame((now) => this.draw(now));
  }

  private draw(now: number) {
    this.frame = 0;
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    const dt = this.last ? Math.min((now - this.last) / 1000, 0.05) : 0.016;
    let busy = false;
    const ease = (from: number, to: number, speed: number) => {
      const next = THREE.MathUtils.damp(from, to, speed, dt);
      if (Math.abs(next - to) < 0.0008) return to;
      busy = true;
      return next;
    };
    const { body, head, left, right } = this.parts;
    const spin = (this.figure.rotation.y = ease(this.figure.rotation.y, this.pose.turn + this.turned, 10));
    // the head follows the pointer as far as a neck can turn
    head.rotation.y = ease(head.rotation.y, THREE.MathUtils.clamp(this.look.x * 0.7 - Math.sin(spin) * 0.5, -0.75, 0.75), 9);
    head.rotation.x = ease(head.rotation.x, this.look.y * 0.22, 9);
    for (const [arm, to] of [[left, this.pose.left], [right, this.pose.right]] as const)
      (["x", "y", "z"] as const).forEach((axis, i) => (arm.rotation[axis] = ease(arm.rotation[axis], to[i], 12)));
    this.hop = Math.max(0, this.hop - dt * 2.4);
    body.position.y = Math.sin(this.hop * Math.PI) * 0.14;
    this.faces.forEach((face, i) => (face.visible = i === this.face));

    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.render(this.scene, this.camera);
    this.last = busy || this.hop ? now : 0;
    if (this.last) this.kick();
  }

  end() {
    cancelAnimationFrame(this.frame);
    this.frame = -1; // nothing may start again
    this.watch.disconnect();
    this.trash.forEach((t) => t.dispose());
    this.renderer.dispose();
  }
}
