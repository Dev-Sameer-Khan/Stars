import React, { useRef } from "react";
import vertexShader from "../shaders/vertex.glsl?raw";
import fragmentShader from "../shaders/fragment.glsl?raw";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";

const Star = () => {
  const mate = useRef(null);
  let count = 1000;
  let radius = 100;
  const position = new Float32Array(count * 3);
  const color = new Float32Array(count * 3);
  const offset = new Float32Array(count);
  const size = new Float32Array(count);
  //   const c = new THREE.Color("red");

  const randColor = gsap.utils.random(
    [new THREE.Color("red"), new THREE.Color("green"), new THREE.Color("blue")],
    true
  );
  for (let i = 0; i < count; i++) {
    let i3 = i * 3;
    position[i3 + 0] = (Math.random() - 0.5) * radius;
    position[i3 + 1] = (Math.random() - 0.5) * radius;
    position[i3 + 2] = (Math.random() - 0.5) * radius;

    offset[i] = Math.random() * Math.PI;
    size[i] = Math.random();

    const c = randColor();

    color[i3 + 0] = c.r;
    color[i3 + 1] = c.g;
    color[i3 + 2] = c.b;
  }

  useFrame(({ clock }) => {
    mate.current.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[position, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[color, 3]} />
        <bufferAttribute attach="attributes-aOffset" args={[offset, 1]} />
        <bufferAttribute attach="attributes-aSize" args={[size, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={mate}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blendAlpha={THREE.AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
        }}
      />
    </points>
  );
};

export default Star;
