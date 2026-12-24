import { Canvas } from "@react-three/fiber";
import "./Game.css";

const Game = () => {
  const cubeSize = 2;

  return (
    <>
      <div id="game-container">
        <Canvas>
          <mesh>
            <boxGeometry args={[cubeSize, cubeSize, cubeSize]} />
            <meshStandardMaterial />
          </mesh>
          <ambientLight intensity={0.1} />
          <directionalLight color="red" position={[0, 0, 5]} />
        </Canvas>
      </div>
    </>
  );
};

export default Game;
