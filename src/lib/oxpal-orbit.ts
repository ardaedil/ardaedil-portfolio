import {
  DirectionalLight, GridHelper, HemisphereLight, OrthographicCamera, Scene,
  Spherical, Vector3, WebGLRenderer, type BufferGeometry, type Material, type Object3D,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { makeOxpalHardware } from "./oxpal-hardware";

export type OxpalView = "isometric" | "front" | "top";

const views: Record<OxpalView, [number, number]> = {
  isometric: [0.88, 1.12],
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
  const grid = new GridHelper(9.5, 19, 0x576861, 0x42524c);
  grid.position.y = -0.1;
  grid.material.transparent = true;
  grid.material.opacity = 0.47;
  const keyLight = new DirectionalLight(0xfff4dd, 2);
  keyLight.position.set(3, 6, 5);
  const fillLight = new DirectionalLight(0xc6e6ff, 0.95);
  fillLight.position.set(-4, 2, -5);
  scene.add(assembly, grid, new HemisphereLight(0xf4fcf9, 0x595f5b, 1.9), keyLight, fillLight);

  let expanded = false;
  const render = () => renderer.render(scene, camera);
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const aspect = width / height;
    const verticalSize = Math.max(expanded ? 5.65 : 4.75, 4.5 / aspect);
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

  function setExploded(enabled: boolean) {
    expanded = enabled;
    explode(enabled);
    const elevation = enabled ? 1.78 : 1.05;
    camera.position.y += elevation - controls.target.y;
    controls.target.y = elevation;
    controls.update();
    resize();
  }

  controls.target.y = 1.05;
  view("isometric");
  resize();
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
    renderer.dispose();
  }

  return { view, rotate, setExploded, dispose };
}
