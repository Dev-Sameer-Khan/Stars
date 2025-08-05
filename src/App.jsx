import { Canvas } from "@react-three/fiber";
import React from "react";
import Star from "./components/Star";
import { OrbitControls } from "@react-three/drei";

const App = () => {
  return (
    <section style={{ width: "100%", height: "100vh",backgroundColor:"#111" }}>
      <Canvas>
        <Star />
        <OrbitControls />
      </Canvas>
    </section>
  );
};

export default App;
