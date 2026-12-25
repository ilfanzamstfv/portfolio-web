import {
  CapsuleGeometry,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  Scene,
  Shape,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
  type BufferGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const paint = (color: string) =>
  new MeshPhysicalMaterial({ color, roughness: 0.45, clearcoat: 0.3 });

// Orange fur, lighter towards the top.
function fur(geometry: BufferGeometry, bottom: number, top: number) {
  const y = geometry.getAttribute("position");
  const low = new Color("#ff7a2e");
  const high = new Color("#ffc13b");
  const colors: number[] = [];
  for (let i = 0; i < y.count; i++) {
    const t = Math.min(1, Math.max(0, (y.getY(i) - bottom) / (top - bottom)));
    colors.push(...low.clone().lerp(high, t).toArray());
  }
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return new Mesh(
    geometry,
    new MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.5,
      clearcoat: 0.25,
    }),
  );
}

// Triangle with rounded edges, standing on y = 0.
function earGeometry(size: number, depth: number) {
  const s = new Shape();
  s.moveTo(-0.42 * size, 0);
  s.lineTo(0.42 * size, 0);
  s.quadraticCurveTo(0.3 * size, 0.55 * size, 0.07 * size, 0.88 * size);
  s.quadraticCurveTo(0, 0.96 * size, -0.07 * size, 0.88 * size);
  s.quadraticCurveTo(-0.3 * size, 0.55 * size, -0.42 * size, 0);
  return new ExtrudeGeometry(s, {
    depth,
    bevelSize: 0.1 * size,
    bevelThickness: 0.1 * size,
    bevelSegments: 8,
    curveSegments: 16,
  });
}

function buildCat() {
  const cat = new Group();
  const add = (mesh: Mesh, x: number, y: number, z: number, parent = cat) => {
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const pink = paint("#ff6f91");
  const dark = paint("#2b1d1a");
  const cream = paint("#fff0d9");
  const stripe = paint("#e8641b");

  add(fur(new RoundedBoxGeometry(2.4, 2, 1.7, 10, 0.68), -1, 1), 0, 0, 0);

  const eyes: Group[] = [];
  for (const side of [-1, 1]) {
    const ear = new Group();
    ear.position.set(side * 0.72, 0.68, -0.1);
    ear.rotation.z = side * -0.2;
    add(fur(earGeometry(0.95, 0.2), -1.6, 0.4), 0, 0, 0, ear);
    add(new Mesh(earGeometry(0.55, 0.05), pink), 0, 0.16, 0.24, ear);
    cat.add(ear);

    const eye = new Group();
    eye.position.set(side * 0.52, 0.16, 0.84);
    const ball = add(
      new Mesh(new CapsuleGeometry(0.13, 0.14, 8, 24), dark),
      0,
      0,
      0,
      eye,
    );
    ball.scale.z = 0.5;
    const glint = new Mesh(new SphereGeometry(0.045, 16, 16), cream);
    add(glint, 0.04, 0.1, 0.06, eye);
    cat.add(eye);
    eyes.push(eye);

    const cheek = add(
      new Mesh(new SphereGeometry(0.3, 32, 32), cream),
      side * 0.2,
      -0.34,
      0.78,
    );
    cheek.scale.set(1, 0.78, 0.6);

    // Half rings side by side make the "w" smile.
    const smile = add(
      new Mesh(new TorusGeometry(0.15, 0.03, 12, 32, Math.PI), dark),
      side * 0.15,
      -0.33,
      0.96,
    );
    smile.rotation.z = Math.PI;

    for (const row of [0, 1]) {
      const whisker = add(
        new Mesh(new CapsuleGeometry(0.024, 0.5, 4, 12), stripe),
        side * 1.22,
        -0.2 - row * 0.22,
        0.5,
      );
      whisker.rotation.z = Math.PI / 2 + side * (row ? -0.16 : 0.1);
    }
  }

  const nose = add(
    new Mesh(new SphereGeometry(0.11, 24, 24), pink),
    0,
    -0.2,
    0.99,
  );
  nose.scale.set(1.2, 0.8, 0.7);

  for (const [x, length] of [
    [-0.24, 0.16],
    [0, 0.28],
    [0.24, 0.16],
  ]) {
    const mark = add(
      new Mesh(new CapsuleGeometry(0.05, length, 6, 16), stripe),
      x,
      0.7,
      0.74,
    );
    mark.rotation.x = -0.5;
    mark.scale.z = 0.5;
  }

  return { cat, eyes };
}

// Draws the cat into `host` until the returned function is called. Throws when WebGL is unavailable.
export function mountCat(host: HTMLElement, onReady: () => void) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new Scene();
  const key = new DirectionalLight("#ffffff", 2.4);
  key.position.set(-2, 3, 4);
  const rim = new DirectionalLight("#ffd0e0", 1.2);
  rim.position.set(3, -1, 2);
  scene.add(new HemisphereLight("#ffffff", "#ffb08a", 1.6), key, rim);
  const { cat, eyes } = buildCat();
  cat.position.y = -0.2;
  scene.add(cat);
  const camera = new PerspectiveCamera(28, 1, 0.1, 20);
  camera.position.z = 7;

  let look = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = host.getBoundingClientRect();
    look = {
      x: (e.clientX - r.left - r.width / 2) / innerWidth,
      y: (e.clientY - r.top - r.height / 2) / innerHeight,
    };
  };

  let last = 0;
  const draw = (ms: number) => {
    const t = ms / 1000;
    // Frame-rate independent easing; capped so the head doesn't jump after a pause.
    const ease = 1 - Math.exp(-6 * Math.min(t - last, 0.1));
    last = t;
    cat.rotation.y += (look.x * 1.1 - cat.rotation.y) * ease;
    cat.rotation.x += (look.y * 0.8 - cat.rotation.x) * ease;
    const blink = Math.min(1, Math.abs((t % 4) - 3.9) / 0.09);
    for (const eye of eyes) eye.scale.y = Math.max(0.08, blink);
    renderer.render(scene, camera);
  };

  const resize = new ResizeObserver(() => {
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    renderer.render(scene, camera);
  });
  const visible = new IntersectionObserver(([entry]) =>
    renderer.setAnimationLoop(entry.isIntersecting ? draw : null),
  );

  host.append(canvas);
  resize.observe(host);
  visible.observe(host);
  addEventListener("pointermove", onMove);
  renderer.compileAsync(scene, camera).then(onReady);

  return () => {
    resize.disconnect();
    visible.disconnect();
    removeEventListener("pointermove", onMove);
    renderer.setAnimationLoop(null);
    scene.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      o.geometry.dispose();
      o.material.dispose();
    });
    renderer.dispose();
    canvas.remove();
  };
}
