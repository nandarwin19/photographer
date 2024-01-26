import { OrbitControls, PerspectiveCamera, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { Suspense, useEffect, useState } from "react";
import Model from "./Model";
import CanvasLoader from "./CanvasLoader";

const CanvasThree = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    // Set initial value
    setIsMobile(mediaQuery.matches);

    // Add event listener
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    // Remove event listener on component unmount
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []); // The dependency array can be empty if you only want to run the effect once

  return (
    <Canvas
      style={{
        height: "500px",
        width: "100%",
        overflow: "hidden",
        position: "relative",
      }}
      camera={{ fov: 25, near: 0.1, far: 1000, position: [20, 3, 5] }}
      frameloop="demand"
      shadows
      gl={{ preserveDrawingBuffer: true }}
    >
      <ambientLight />
      <hemisphereLight intensity={0.15} groundColor="black" />
      <directionalLight />
      <pointLight intensity={1} />

      <PerspectiveCamera makeDefault position={[0, 0, 5]} />

      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableDamping={true}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
          enableZoom={false}
        />
        <Model isMobile={isMobile} />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default CanvasThree;
