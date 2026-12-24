import { useRef } from "react";
import type { Mesh } from "three";
import TexturedBlock, { type Vec3 } from "./TexturedBlock";

// 8 wide, 1 deep seen from above: the same 8:1 shape as paddle.png (128×16),
// so the texture isn't stretched.
const PADDLE_SIZE: Vec3 = [8, 1, 1];

// +z is the bottom of the screen (the camera's "up" is -z).
const PADDLE_START: Vec3 = [0, 0, 10];

// The player's paddle. Later: A/D keys and useFrame, moving
// meshRef.current.position.x every frame.
const Paddle = () => {
  const meshRef = useRef<Mesh>(null);

  return (
    <TexturedBlock
      ref={meshRef}
      position={PADDLE_START}
      size={PADDLE_SIZE}
      texture="paddle"
    />
  );
};

export default Paddle;
