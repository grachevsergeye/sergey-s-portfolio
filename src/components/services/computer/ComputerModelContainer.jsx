import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { ComputerModel } from "./ComputerModel";
import { OrbitControls, PerspectiveCamera, Stage } from "@react-three/drei";

const ComputerModelContainer = ({ isPlaying = true }) => {
  return (
    <Canvas>
      <Suspense fallback={null}>
        <Stage environment="forest" intensity={0.5}>
          <ComputerModel />
        </Stage>

        <OrbitControls
          enableZoom={false}
          enableRotate
          enablePan
          autoRotate={isPlaying}
        />

        <PerspectiveCamera
          position={[-1, 0, 1.8]}
          zoom={0.8}
          makeDefault
        />
      </Suspense>
    </Canvas>
  );
};

export default ComputerModelContainer;