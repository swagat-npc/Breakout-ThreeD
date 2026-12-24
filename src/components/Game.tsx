import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Block, { type Vec3 } from "./Block";
import "./Game.css";

const BLOCK_SIZE = 2;

// Plus shape laid out on the x–z plane (y stays 0).
// The camera looks straight down with -z as screen-up,
// so -z appears at the top of the screen and +z at the bottom.
const blockPositions: Vec3[] = [
  [0, 0, 0], // center
  [-BLOCK_SIZE, 0, 0], // left
  [BLOCK_SIZE, 0, 0], // right
  [0, 0, -BLOCK_SIZE], // up
  [0, 0, BLOCK_SIZE], // down
];

const Game = () => {
  return (
    <div id="game-container">
      {/*
        Orthographic camera straight above the scene, looking down.
        - zoom: pixels per world unit (higher = bigger); distance doesn't affect size.
        - up: [0, 0, -1] makes -z the top of the screen. Looking straight down,
          the default up (+y) is parallel to the view direction, so it must be set.
        - style: pinned to all four edges of #game-container. Its own
          height: 100% can't work there, because the container's height comes
          from flex-grow and isn't a fixed height the percentage can use.
      */}
      <Canvas
        style={{ position: "absolute", inset: 0 }}
        orthographic
        camera={{ position: [0, 20, 0], zoom: 20, up: [0, 0, -1] }}
      >
        {/* Only the blocks wait for the texture to load; the page renders right away */}
        <Suspense fallback={null}>
          {blockPositions.map((pos, i) => (
            <Block key={i} position={pos} size={BLOCK_SIZE} />
          ))}
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Game;
