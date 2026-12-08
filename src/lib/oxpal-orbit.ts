import {
  DirectionalLight, GridHelper, HemisphereLight, OrthographicCamera, Scene,
  Spherical, Vector3, WebGLRenderer, type BufferGeometry, type Material, type Object3D,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { makeOxpalHardware } from "./oxpal-hardware";
import { makeOxpalShell } from "./oxpal-shell";

export type OxpalView = "isometric" | "front" | "top";
export type OxpalConfiguration = "shell" | "hardware" | "exploded";

const configurations: Record<OxpalConfiguration, { elevation: number; height: number; width: number }> = {
  shell: { elevation: 1.05, height: 6.2, width: 6.15 },
  hardware: { elevation: 1.05, height: 4.75, width: 4.5 },
  exploded: { elevation: 1.78, height: 5.65, width: 4.5 },
};

const views: Record<OxpalView, [number, number]> = {
  isometric: [0.72, 1.14],
  front: [Math.PI / 2, Math.PI / 2],
  top: [0, 0.001],
};

export function startOxpalOrbit(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const camera = new OrthographicCamera(-3, 3, 3, -3, 0.1, 40);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.rotateSpeed = 0.75;
  controls.maxPolarAngle = Math.PI * 0.86;

  const scene = new Scene();
  const { assembly, explode } = makeOxpalHardware();
  const { shell, layers, floor } = makeOxpalShell();
  const grid = new GridHelper(9.5, 19, 0x576861, 0x42524c);
  grid.material.transparent = true;
  grid.material.opacity = 0.47;
  const keyLight = new DirectionalLight(0xfff4dd, 2);
  keyLight.position.set(3, 6, 5);
  const fillLight = new DirectionalLight(0xc6e6ff, 0.95);
  fillLight.position.set(-4, 2, -5);
  scene.add(assembly, shell, grid, new HemisphereLight(0xf4fcf9, 0x595f5b, 1.9), keyLight, fillLight);

  let configuration: OxpalConfiguration = "shell";
  const render = () => renderer.render(scene, camera);
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const aspect = width / height;
    const framing = configurations[configuration];
    const verticalSize = Math.max(framing.height, framing.width / aspect);
    camera.top = verticalSize / 2;
    camera.bottom = -camera.top;
    camera.right = camera.top * aspect;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  };

  const spherical = new Spherical();
  const offset = new Vector3();
  const direction = new Vector3();

  function orbit(azimuth: number, polar: number) {
    const tilt = Math.min(controls.maxPolarAngle, Math.max(0.001, polar));
    camera.position.copy(controls.target).add(offset.setFromSpherical(spherical.set(8, tilt, azimuth)));
    controls.update();
    render();
  }

  function view(name: OxpalView) {
    orbit(...views[name]);
  }

  function rotate(azimuth: number, polar: number) {
    spherical.setFromVector3(direction.copy(camera.position).sub(controls.target));
    orbit(spherical.theta + azimuth, spherical.phi + polar);
  }

  function setConfiguration(next: OxpalConfiguration) {
    configuration = next;
    shell.visible = next === "shell";
    assembly.visible = !shell.visible;
    explode(next === "exploded");
    grid.position.y = shell.visible ? floor : -0.1;
    const { elevation } = configurations[next];
    camera.position.y += elevation - controls.target.y;
    controls.target.y = elevation;
    controls.update();
    resize();
  }

  view("isometric");
  setConfiguration("shell");
  controls.addEventListener("change", render);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  function dispose() {
    observer.disconnect();
    controls.removeEventListener("change", render);
    controls.dispose();
    const materials = new Set<Material>();
    scene.traverse((object: Object3D & { geometry?: BufferGeometry; material?: Material }) => {
      object.geometry?.dispose();
      if (object.material) materials.add(object.material);
    });
    for (const material of materials) material.dispose();
    layers.dispose();
    renderer.dispose();
  }

  return { view, rotate, setConfiguration, dispose };
}
