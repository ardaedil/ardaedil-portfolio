import {
  BoxGeometry, CylinderGeometry, EdgesGeometry, ExtrudeGeometry, Group,
  LineBasicMaterial, LineSegments, Mesh, MeshStandardMaterial, Path, Shape,
  type BufferGeometry, type Material,
} from "three";

// One scene unit represents 30 mm across the 90 mm plates in Figure 4.
// The vertical spacing and electronics are approximated from Figure 3.
const plateSize = 3;
const thickness = 0.095;
const boardHeight = 0.13;
const levels = [0, 1.12, 2.13];
const standoffs = [-1.33, 0, 1.33].flatMap((x) => [-1.33, 1.33].map((z) => [x, z]));

function roundedRectangle(path: Path, x: number, z: number, width: number, depth: number, radius: number) {
  path.moveTo(x + radius, z);
  path.lineTo(x + width - radius, z);
  path.quadraticCurveTo(x + width, z, x + width, z + radius);
  path.lineTo(x + width, z + depth - radius);
  path.quadraticCurveTo(x + width, z + depth, x + width - radius, z + depth);
  path.lineTo(x + radius, z + depth);
  path.quadraticCurveTo(x, z + depth, x, z + depth - radius);
  path.lineTo(x, z + radius);
  path.quadraticCurveTo(x, z, x + radius, z);
}

function plateGeometry(level: number) {
  const outline = new Shape();
  const half = plateSize / 2;
  roundedRectangle(outline, -half, -half, plateSize, plateSize, 0.075);
  if (level === 1) {
    const opening = new Path();
    roundedRectangle(opening, -0.77, -1.11, 1.5, 0.53, 0.02);
    outline.holes.push(opening);
  }
  const holes = level === 2 ? standoffs : [...standoffs, [-0.72, -0.42], [0.72, -0.42], [-0.72, 0.68], [0.72, 0.68]];
  for (const [x, z] of holes) {
    const hole = new Path();
    hole.absarc(x, z, 0.06, 0, Math.PI * 2, true);
    outline.holes.push(hole);
  }
  const geometry = new ExtrudeGeometry(outline, { depth: thickness, bevelEnabled: false, curveSegments: 10 });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, -thickness / 2, 0);
  return geometry;
}

export function makeOxpalHardware() {
  const assembly = new Group();
  const frame = new MeshStandardMaterial({ color: 0x9ca79a, roughness: 0.64 });
  const steel = new MeshStandardMaterial({ color: 0xb8c0bc, roughness: 0.46 });
  const blue = new MeshStandardMaterial({ color: 0x326f87, roughness: 0.78 });
  const black = new MeshStandardMaterial({ color: 0x252c2e, roughness: 0.75 });
  const rim = new LineBasicMaterial({ color: 0x33433d, transparent: true, opacity: 0.64 });

  function part(parent: Group, geometry: BufferGeometry, material: Material, x: number, y: number, z: number, outline = false) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    if (outline) mesh.add(new LineSegments(new EdgesGeometry(geometry, 27), rim));
    parent.add(mesh);
  }

  const shelves = levels.map((height, level) => {
    const shelf = new Group();
    shelf.position.y = height;
    assembly.add(shelf);
    part(shelf, plateGeometry(level), frame, 0, 0, 0, true);
    for (const [x, z] of standoffs) {
      part(shelf, new CylinderGeometry(0.075, 0.075, 0.038, 16), steel, x, 0.062, z);
    }
    return shelf;
  });

  for (let level = 0; level < levels.length - 1; level++) {
    const height = levels[level + 1] - levels[level] - thickness;
    for (const [x, z] of standoffs) {
      part(shelves[level], new CylinderGeometry(level === 0 ? 0.088 : 0.07, 0.065, height, 20), frame,
        x, levels[level + 1] - levels[level] - height / 2 - thickness / 2, z);
    }
  }

  const electronics = new Group();
  assembly.add(electronics);
  electronics.position.y = boardHeight;
  part(electronics, new BoxGeometry(1.7, 0.055, 1.44), blue, 0, 0, 0, true);
  part(electronics, new BoxGeometry(1.26, 0.15, 0.14), black, -0.16, 0.1, -0.6);
  part(electronics, new BoxGeometry(1.3, 0.15, 0.14), black, -0.15, 0.1, 0.6);
  part(electronics, new BoxGeometry(0.46, 0.092, 0.28), black, -0.17, 0.077, 0.02, true);
  // Open metal housing for the Uno's USB connector.
  for (const y of [0.06, 0.31]) {
    part(electronics, new BoxGeometry(0.37, 0.033, 0.42), steel, 0.82, y, 0.36, true);
  }
  for (const z of [0.165, 0.555]) {
    part(electronics, new BoxGeometry(0.37, 0.25, 0.032), steel, 0.82, 0.185, z, true);
  }
  part(electronics, new BoxGeometry(0.07, 0.22, 0.35), black, 0.67, 0.18, 0.36);
  part(electronics, new BoxGeometry(0.39, 0.23, 0.32), black, 0.75, 0.15, -0.44, true);
  for (const z of [-0.27, -0.1]) {
    part(electronics, new CylinderGeometry(0.069, 0.069, 0.15, 14), steel, 0.44, 0.1, z);
  }

  function explode(enabled: boolean) {
    shelves[1].position.y = levels[1] + (enabled ? 0.75 : 0);
    shelves[2].position.y = levels[2] + (enabled ? 1.48 : 0);
    electronics.position.y = boardHeight + (enabled ? 0.31 : 0);
  }

  return { assembly, explode };
}
