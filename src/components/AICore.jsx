import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  Points,
  PointMaterial,
  OrbitControls,
  MeshDistortMaterial,
} from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

// ---------------------------------------------------------------------------
//  THE AI CORE — a glowing, gently morphing "neural core" wrapped in a
//  wireframe shell, surrounded by an orbiting neural network and a particle
//  cloud. Bloom makes the neon pop. Draggable (auto-rotates when idle).
// ---------------------------------------------------------------------------

function NeuralNetwork({ count = 70, radius = 2.4 }) {
  const group = useRef()

  const { nodes, lineGeo } = useMemo(() => {
    const pts = []
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = radius * (0.85 + Math.random() * 0.25)
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ),
      )
    }

    const linePos = []
    for (let i = 0; i < pts.length; i++) {
      const dists = []
      for (let j = 0; j < pts.length; j++) {
        if (i !== j) dists.push([j, pts[i].distanceTo(pts[j])])
      }
      dists.sort((a, b) => a[1] - b[1])
      const links = 2 + Math.floor(Math.random() * 2)
      for (let k = 0; k < links; k++) {
        const j = dists[k][0]
        if (j > i) {
          linePos.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
        }
      }
    }

    const positions = new Float32Array(pts.length * 3)
    pts.forEach((p, i) => {
      positions[i * 3] = p.x
      positions[i * 3 + 1] = p.y
      positions[i * 3 + 2] = p.z
    })

    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePos), 3))

    return { nodes: positions, lineGeo: g }
  }, [count, radius])

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.12
  })

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.32}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
      <Points positions={nodes} stride={3}>
        <PointMaterial
          transparent
          color="#67e8f9"
          size={0.07}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  )
}

function Core() {
  const shell = useRef()
  useFrame((_, delta) => {
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.18
      shell.current.rotation.x += delta * 0.06
    }
  })

  return (
    <group>
      {/* Glowing morphing core */}
      <mesh>
        <icosahedronGeometry args={[1.15, 12]} />
        <MeshDistortMaterial
          color="#3b82f6"
          emissive="#22d3ee"
          emissiveIntensity={1.4}
          distort={0.4}
          speed={1.8}
          roughness={0.15}
          metalness={0.9}
        />
      </mesh>
      {/* Wireframe shell */}
      <mesh ref={shell} scale={1.45}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial
          color="#8b5cf6"
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  )
}

function Particles({ count = 900 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < arr.length; i++) arr[i] = (Math.random() - 0.5) * 14
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02
  })

  return (
    <group ref={ref}>
      <Points positions={positions} stride={3}>
        <PointMaterial
          transparent
          color="#8b5cf6"
          size={0.022}
          sizeAttenuation
          depthWrite={false}
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  )
}

export default function AICore() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#22d3ee" />
      <pointLight position={[-5, -3, 2]} intensity={1.5} color="#8b5cf6" />

      <Particles />
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
        <Core />
        <NeuralNetwork />
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.9}
        rotateSpeed={0.5}
      />

      <EffectComposer>
        <Bloom
          intensity={0.9}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  )
}
