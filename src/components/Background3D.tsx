'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';

export default function Background3D() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const webglSupport = useWebGLSupport();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  if (!webglSupport || reducedMotion) {
    return <CSSFallback />;
  }

  return (
    <div className="canvas-container" style={{ zIndex: -1 }}>
      <Canvas
        ref={canvasRef}
        camera={{ position: [0, 0, 50], fov: 45 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
        style={{ touchAction: 'none' }}
        onCreated={({ gl }) => {
          gl.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 1.5));
        }}
      >
        <fog attach="fog" args={['#050814', 10, 100]} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 10]} intensity={0.5} color="#00D4FF" />
        <directionalLight position={[-10, -10, -10]} intensity={0.3} color="#8B5CF6" />

        <ParticleField count={isMobile ? 400 : 1200} />
        <NeuralNetwork nodeCount={isMobile ? 30 : 60} />
        <DataShapes count={isMobile ? 5 : 12} />
        <ParallaxController />
      </Canvas>

      {/* Gradient scrims for text readability */}
      <div className="canvas-overlay" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-dark via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

function CSSFallback() {
  return (
    <div className="fixed inset-0 -z-10 bg-dark">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-accent-purple/5 animate-glow-pulse" />
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300D4FF' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />
    </div>
  );
}

function ParticleField({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  useEffect(() => {
    if (!pointsRef.current) return;

    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alphas = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const radius = 15 + Math.random() * 35;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      sizes[i] = 0.5 + Math.random() * 1.5;
      alphas[i] = 0.1 + Math.random() * 0.4;
    }

    const geometry = pointsRef.current.geometry;
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.size.needsUpdate = true;
    geometry.attributes.alpha.needsUpdate = true;

    // Initialize material with custom uniforms
    const material = pointsRef.current.material as THREE.PointsMaterial;
    material.uniforms = material.uniforms || {};
    material.uniforms.uTime = { value: 0 };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const material = pointsRef.current.material as THREE.PointsMaterial & { uniforms: { uTime: { value: number } } };

    material.uniforms.uTime.value += delta;

    for (let i = 0; i < count; i++) {
      positions[i * 3] += (Math.random() - 0.5) * 0.02;
      positions[i * 3 + 1] += (Math.random() - 0.5) * 0.02;
      positions[i * 3 + 2] += (Math.random() - 0.5) * 0.02;

      const dist = Math.sqrt(
        positions[i * 3] ** 2 + positions[i * 3 + 1] ** 2 + positions[i * 3 + 2] ** 2
      );
      if (dist > 60) {
        positions[i * 3] *= 0.95;
        positions[i * 3 + 1] *= 0.95;
        positions[i * 3 + 2] *= 0.95;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={count} itemSize={1} />
        <bufferAttribute attach="attributes-alpha" count={count} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        onBeforeCompile={(shader) => {
          shader.uniforms.uTime = { value: 0 };
          shader.vertexShader = `
            attribute float size;
            attribute float alpha;
            uniform float uTime;
            varying float vAlpha;
            void main() {
              vAlpha = alpha;
              vec3 pos = position;
              pos.y += sin(uTime * 0.5 + position.x * 0.1) * 0.5;
              vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
              gl_PointSize = size * (300.0 / -mvPosition.z);
              gl_Position = projectionMatrix * mvPosition;
            }
          `;
          shader.fragmentShader = `
            varying float vAlpha;
            void main() {
              float dist = length(gl_PointCoord - 0.5);
              if (dist > 0.5) discard;
              float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
              gl_FragColor = vec4(0.0, 0.83, 1.0, alpha * vAlpha);
            }
          `;
        }}
      />
    </points>
  );
}

function NeuralNetwork({ nodeCount }: { nodeCount: number }) {
  const nodesRef = useRef<THREE.Group>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  useEffect(() => {
    if (!nodesRef.current || !linesRef.current) return;

    const positions = new Float32Array(nodeCount * 3);
    const connections: number[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const radius = 8 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    const maxConnections = nodeCount * 2;
    for (let i = 0; i < nodeCount; i++) {
      const connCount = Math.min(3, Math.floor(Math.random() * 4));
      for (let j = 0; j < connCount; j++) {
        const target = Math.floor(Math.random() * nodeCount);
        if (target !== i && connections.length < maxConnections * 2) {
          connections.push(i, target);
        }
      }
    }

    const linePositions = new Float32Array(connections.length * 3);
    connections.forEach((idx, i) => {
      linePositions[i * 3] = positions[idx * 3];
      linePositions[i * 3 + 1] = positions[idx * 3 + 1];
      linePositions[i * 3 + 2] = positions[idx * 3 + 2];
    });

    nodesRef.current.children.forEach((child) => {
      if (child instanceof THREE.Points) {
        child.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        child.geometry.attributes.position.needsUpdate = true;
      }
    });

    linesRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    linesRef.current.geometry.attributes.position.needsUpdate = true;
  }, [nodeCount]);

  useFrame((state, delta) => {
    if (!nodesRef.current) return;
    nodesRef.current.rotation.y += delta * 0.02;
    nodesRef.current.rotation.x += delta * 0.01;
    if (linesRef.current) {
      linesRef.current.rotation.y += delta * 0.02;
      linesRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <group ref={nodesRef}>
      {/* Nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodeCount} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          color="#00D4FF"
          size={0.8}
          sizeAttenuation
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Connections */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodeCount * 2} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

function DataShapes({ count }: { count: number }) {
  const shapesRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!shapesRef.current) return;

    const geometries = [
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.SphereGeometry(0.7, 8, 8),
      new THREE.ConeGeometry(0.7, 1.5, 6),
      new THREE.TorusGeometry(0.5, 0.2, 8, 12),
    ];

    shapesRef.current.children.forEach((child, i) => {
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        child.geometry = geometries[Math.floor(Math.random() * geometries.length)];
      }
    });
  }, [count]);

  useFrame((state, delta) => {
    if (!shapesRef.current) return;
    shapesRef.current.rotation.y += delta * 0.03;
    shapesRef.current.rotation.x += delta * 0.02;

    shapesRef.current.children.forEach((child, i) => {
      if (child instanceof THREE.Mesh) {
        child.rotation.x += delta * (0.1 + i * 0.05);
        child.rotation.y += delta * (0.15 + i * 0.03);
      }
    });
  });

  return (
    <group ref={shapesRef} position={[0, 0, -20]}>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 60,
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 30 - 20,
          ]}
          scale={0.5 + Math.random() * 1.5}
          rotation={[Math.random(), Math.random(), Math.random()]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial
            color={Math.random() > 0.5 ? '#00D4FF' : '#8B5CF6'}
            transparent
            opacity={0.15}
            wireframe
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function ParallaxController() {
  const { camera, viewport } = useThree();
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      targetRef.current.x = (e.clientX / viewport.width) * 2 - 1;
      targetRef.current.y = -(e.clientY / viewport.height) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [viewport.width, viewport.height]);

  useFrame(() => {
    currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.05;
    currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.05;

    camera.position.x = currentRef.current.x * 3;
    camera.position.y = currentRef.current.y * 3;
    camera.lookAt(0, 0, 0);
  });

  return null;
}