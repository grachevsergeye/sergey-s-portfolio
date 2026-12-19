import { OrbitControls, PerspectiveCamera, Stage } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Mugcoffee } from "./Mugcoffee";

const MugcoffeeContainer = ({ isPlaying = true }) => {
  return (
    <Canvas>
      <Suspense fallback={null}>
        <Stage environment="dawn" intensity={10}>
          <Mugcoffee />
        </Stage>

        <OrbitControls
          enableZoom
          enableRotate
          enablePan
          autoRotate={isPlaying}
        />

        <PerspectiveCamera
          position={[0, -1, 33]}
          zoom={0.75}
          makeDefault
        />
      </Suspense>
    </Canvas>
  );
};

export default MugcoffeeContainer;