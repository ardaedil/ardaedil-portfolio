import {
  DataTexture, DoubleSide, Group, LatheGeometry, LinearFilter, LinearMipmapLinearFilter,
  Mesh, MeshStandardMaterial, SphereGeometry, Vector2, Vector3,
} from "three";

// The housing follows the silhouette and sensor opening in Figures 1 and 2.
// Its size and opening are approximate, scaled around the reconstructed frame.
const radius = 2.53;
const openingAngle = 0.265;
const openingRadius = radius * Math.sin(openingAngle);
const openingDepth = radius * Math.cos(openingAngle);

function printLayers() {
  const pixels = new Uint8Array(256 * 4);
  const heights = [45, 105, 175, 235, 175, 105, 45, 20];
  for (let row = 0; row < 256; row++) {
    const height = heights[row % heights.length];
    pixels.set([height, height, height, 255], row * 4);
  }
  const texture = new DataTexture(pixels, 1, 256);
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

export function makeOxpalShell() {
  const shell = new Group();
  shell.position.y = 1.05;
  const opening = new Vector3(0.91, 0.4, 0.14).normalize();
  shell.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), opening);

  const body = new SphereGeometry(radius, 96, 64, 0, Math.PI * 2, openingAngle, Math.PI - openingAngle);
  body.rotateX(Math.PI / 2);
  const layers = printLayers();
  shell.add(new Mesh(body, new MeshStandardMaterial({
    color: 0xc82519,
    roughness: 0.41,
    bumpMap: layers,
    bumpScale: 0.024,
  })));

  // Shape the gray rim and recessed sensor cradle along the open end.
  const rim = new LatheGeometry([
    new Vector2(openingRadius + 0.08, openingDepth - 0.14),
    new Vector2(openingRadius + 0.14, openingDepth + 0.04),
    new Vector2(openingRadius + 0.12, openingDepth + 0.23),
    new Vector2(openingRadius + 0.06, openingDepth + 0.36),
    new Vector2(openingRadius - 0.03, openingDepth + 0.41),
    new Vector2(openingRadius - 0.12, openingDepth + 0.39),
    new Vector2(openingRadius - 0.17, openingDepth + 0.31),
    new Vector2(openingRadius - 0.19, openingDepth + 0.21),
  ], 64);
  rim.rotateX(Math.PI / 2);
  shell.add(new Mesh(rim, new MeshStandardMaterial({ color: 0xb5aeaa, roughness: 0.59, side: DoubleSide })));

  const recess = new LatheGeometry([
    new Vector2(0, openingDepth - 0.33),
    new Vector2(openingRadius - 0.24, openingDepth - 0.32),
    new Vector2(openingRadius - 0.18, openingDepth - 0.24),
    new Vector2(openingRadius - 0.18, openingDepth + 0.26),
  ], 64);
  recess.rotateX(Math.PI / 2);
  shell.add(new Mesh(recess, new MeshStandardMaterial({ color: 0x292323, roughness: 0.85, side: DoubleSide })));

  return { shell, layers, floor: 1.05 - radius - 0.04 };
}
