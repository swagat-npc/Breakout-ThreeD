import { useTexture } from "@react-three/drei";
import { NearestFilter } from "three";
import blockFaceUrl from "../assets/block-face.png";

export type Vec3 = [number, number, number];

interface BlockProps {
  position: Vec3;
  size?: number;
}

// A single textured cube.
// Must be rendered inside <Canvas> and under a <Suspense> boundary:
// useTexture suspends until the image has loaded.
const Block = ({ position, size = 2 }: BlockProps) => {
  // useTexture caches by URL: the image is loaded once and every Block
  // shares the same texture, no matter how many are rendered.
  // onLoad runs once, when the texture is created: keep the pixel art crisp
  // with no smoothing when scaled, and no mipmaps (blurred, smaller copies
  // three.js would otherwise use when the texture is drawn small).
  const blockFace = useTexture(blockFaceUrl, (texture) => {
    texture.magFilter = NearestFilter;
    texture.minFilter = NearestFilter;
    texture.generateMipmaps = false;
    texture.needsUpdate = true;
  });

  return (
    <mesh position={position}>
      <boxGeometry args={[size, size, size]} />
      {/* Basic material ignores lights: the texture shows exactly as drawn */}
      <meshBasicMaterial map={blockFace} />
    </mesh>
  );
};

export default Block;
