import { useAnimations, useGLTF } from "@react-three/drei";
import React from "react";

const Model = ({ isMobile }) => {
  const model = useGLTF("./model/camera2.glb");

  console.log(model);
  console.log("Hello");
  return (
    <>
      <ambientLight />
      <hemisphereLight intensity={0.15} groundColor="black" />
      <directionalLight />
      <pointLight intensity={1} />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <primitive
        position-y={-0.8}
        scale={isMobile ? [13, 13, 13] : [16, 16, 16]}
        object={model.scene}
      />
    </>
  );
};

// const camera = () => {
//     return (
//       <Canvas
//         style={{
//           height: "500px",
//           width: "100%",
//           overflow: "hidden",
//           position: "relative",
//         }}
//         camera={{ fov: 75, near: 0.1, far: 1000, position: [0, 2, 7] }}
//       >
//         <ambientLight />
//         <hemisphereLight intensity={0.15} groundColor="black" />
//         <directionalLight />
//         <pointLight intensity={1} />
//         <OrbitControls
//           enableDamping={true}
//           maxPolarAngle={Math.PI / 2}
//           minPolarAngle={Math.PI / 2}
//         />

//         <PerspectiveCamera makeDefault position={[0, 0, 5]} />

//         {/* Place your Three.js elements here, not regular HTML elements */}
//         <Model />
//       </Canvas>
//     );
// }

export default Model;
