import { Suspense, type Ref } from "react";
import { useTexture } from "@react-three/drei";
import { NearestFilter, type Mesh, type Texture } from "three";
import { textures, type TextureName } from "../assets/textures";
import { missingTexture } from "./missingTexture";
import TextureErrorBoundary from "./TextureErrorBoundary";

export type Vec3 = [number, number, number];

interface TexturedBlockProps {
  position: Vec3;
  /** Width (x), height (y), depth (z). Seen from above: x by z. */
  size: Vec3;
  texture: TextureName;
  /** Lets a parent (e.g. Paddle) move the mesh directly. */
  ref?: Ref<Mesh>;
}

interface BlockMeshProps {
  position: Vec3;
  size: Vec3;
  map: Texture;
  ref?: Ref<Mesh>;
}

// The mesh itself, with whatever texture it's given.
const BlockMesh = ({ position, size, map, ref }: BlockMeshProps) => (
  <mesh ref={ref} position={position}>
    <boxGeometry args={size} />
    {/* Basic material ignores lights: the texture shows exactly as drawn */}
    <meshBasicMaterial map={map} />
  </mesh>
);

// Loads the named texture, then renders the block with it.
const LoadedBlock = ({ texture, ...rest }: TexturedBlockProps) => {
  // useTexture caches by URL: each image is loaded once and shared by every
  // block that uses it. onLoad runs once, when the texture is created: keep the
  // pixel art crisp with no smoothing when scaled, and no mipmaps (blurred,
  // smaller copies three.js would otherwise use when the texture is drawn small).
  const map = useTexture(textures[texture], (t) => {
    t.magFilter = NearestFilter;
    t.minFilter = NearestFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
  });

  return <BlockMesh map={map} {...rest} />;
};

// A textured block: the most basic game object. Bricks, the paddle, etc. are all built on it.
// Knows nothing about game behavior.
// - While the texture loads: nothing is drawn (Suspense fallback).
// - If the texture fails to load: drawn with the magenta/black checkerboard.
const TexturedBlock = (props: TexturedBlockProps) => {
  const { texture, ...meshProps } = props;

  return (
    <TextureErrorBoundary
      fallback={<BlockMesh map={missingTexture} {...meshProps} />}
    >
      <Suspense fallback={null}>
        <LoadedBlock texture={texture} {...meshProps} />
      </Suspense>
    </TextureErrorBoundary>
  );
};

export default TexturedBlock;
