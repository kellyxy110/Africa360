"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision mediump float;
  uniform float uTime;
  uniform vec2  uMouse;
  varying vec2  vUv;

  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash2(i + vec2(0.0,0.0)), f - vec2(0.0,0.0)),
          dot(hash2(i + vec2(1.0,0.0)), f - vec2(1.0,0.0)), u.x),
      mix(dot(hash2(i + vec2(0.0,1.0)), f - vec2(0.0,1.0)),
          dot(hash2(i + vec2(1.0,1.0)), f - vec2(1.0,1.0)), u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.1 + vec2(0.31, 0.71);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float t  = uTime * 0.05;

    /* cursor ripple */
    vec2  m    = uMouse * 0.5 + 0.5;
    float dist = distance(uv, m);
    float rip  = smoothstep(0.38, 0.0, dist) * 0.14;

    vec2 p = uv * 2.8;
    float n1 = fbm(p + t + rip);
    float n2 = fbm(p * 1.7 - t * 0.6 + rip * 0.6);
    float n3 = fbm(p * 0.6 + t * 0.25);

    /* African palette */
    vec3 midnight = vec3(0.059, 0.090, 0.165);   /* #0F172A */
    vec3 gold      = vec3(0.957, 0.620, 0.043);   /* #F59E0B */
    vec3 earth     = vec3(0.580, 0.190, 0.047);   /* terracotta */
    vec3 forest    = vec3(0.086, 0.390, 0.180);   /* dark green */

    vec3 col = mix(midnight, earth,  smoothstep(-0.3, 0.5, n1));
    col = mix(col, gold * 0.75,      smoothstep(0.05, 0.85, n2) * 0.55);
    col = mix(col, forest,           smoothstep(0.3, 0.9, n3) * 0.2);
    col = mix(midnight, col, 0.58);

    /* cursor glow */
    col += gold * smoothstep(0.32, 0.0, dist) * 0.45;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function PaintedHeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    const scene  = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime:  { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms })
    );
    scene.add(mesh);

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      uniforms.uMouse.value.set(
        ((e.clientX - rect.left) / rect.width)  * 2 - 1,
        -((e.clientY - rect.top)  / rect.height) * 2 + 1
      );
    };
    window.addEventListener("mousemove", onMouseMove);

    let raf: number;
    const animate = (t: number) => {
      raf = requestAnimationFrame(animate);
      uniforms.uTime.value = t * 0.001;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    const onResize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 mix-blend-overlay pointer-events-none"
      aria-hidden="true"
    />
  );
}
