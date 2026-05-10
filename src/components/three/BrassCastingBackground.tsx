"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 v_uv;
  void main() {
    v_uv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_res;
  uniform vec2 u_mouse;

  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash2(i + vec2(0,0)), f - vec2(0,0)),
          dot(hash2(i + vec2(1,0)), f - vec2(1,0)), u.x),
      mix(dot(hash2(i + vec2(0,1)), f - vec2(0,1)),
          dot(hash2(i + vec2(1,1)), f - vec2(1,1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    vec2 p = uv * vec2(u_res.x / u_res.y, 1.0);

    float t = u_time * 0.05;
    float n1 = fbm(p * 1.6 + t * 0.3);
    float n2 = fbm(p * 4.0 - t * 0.2 + n1 * 1.5);
    float metal = smoothstep(0.3, 0.85, n2);

    // hot spot wandering
    vec2 hot = vec2(0.3 + sin(t) * 0.2, 0.6 + cos(t * 0.7) * 0.15);
    float heat = smoothstep(0.55, 0.0, length(uv - hot));

    vec3 dark = vec3(0.04, 0.06, 0.08);
    vec3 brass = vec3(0.72, 0.54, 0.27);
    vec3 hotbrass = vec3(0.94, 0.67, 0.30);
    vec3 col = mix(dark, brass, metal * 0.55);
    col = mix(col, hotbrass, heat * 0.7);

    float md = length(uv - u_mouse) * 1.6;
    col += vec3(0.18, 0.10, 0.04) * smoothstep(0.6, 0.0, md);

    float vig = smoothstep(1.4, 0.3, length(uv - 0.5));
    col *= 0.45 + 0.55 * vig;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function BrassPlane() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size, mouse } = useThree();

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_res: { value: new THREE.Vector2(size.width, size.height) },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    const u = matRef.current.uniforms;
    u.u_time.value = state.clock.getElapsedTime();
    u.u_res.value.set(size.width, size.height);
    u.u_mouse.value.lerp(
      new THREE.Vector2(mouse.x * 0.5 + 0.5, mouse.y * 0.5 + 0.5),
      0.05
    );
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </mesh>
  );
}

export function BrassCastingBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 opacity-65 pointer-events-none">
      <Canvas orthographic camera={{ position: [0, 0, 1], zoom: 1 }} dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <BrassPlane />
      </Canvas>
    </div>
  );
}
