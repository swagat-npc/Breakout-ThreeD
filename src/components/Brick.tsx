import TexturedBlock, { type Vec3 } from "./TexturedBlock";

export const BRICK_SIZE = 2;

interface BrickProps {
  position: Vec3;
}

// A breakable brick. Later: hit points, being destroyed.
const Brick = ({ position }: BrickProps) => (
  <TexturedBlock
    position={position}
    size={[BRICK_SIZE, BRICK_SIZE, BRICK_SIZE]}
    texture="block"
  />
);

export default Brick;
