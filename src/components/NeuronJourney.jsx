import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import { navSections } from '../data/portfolio'

// ---------------------------------------------------------------------------
//  THE NEURON JOURNEY
//  A scroll-driven dive through a chain of neurons. As you scroll, the camera
//  flies forward; each section sits "at" a neuron, and scrolling carries you
//  THROUGH its translucent membrane (revealing nucleus + organelles inside)
//  and out toward the next neuron deeper in the network.
//
//  Driven by native window scroll (so the navbar / anchors / scroll-spy all
//  keep working), with frame-rate motion smoothing for a cinematic feel.
// ---------------------------------------------------------------------------

const COUNT = navSections.length // one neuron per section
const SPACING = 18 // distance between neurons along the dive axis
const SOMA_R = 3.4 // neuron body radius (camera passes through this)
const CAM_Z = 8 // camera sits this far in front of the "current" neuron

// Cyan -> blue -> violet gradient as you go deeper.
const cA = new THREE.Color('#22d3ee')
const cB = new THREE.Color('#3b82f6')
const cC = new THREE.Color('#a855f7')
function depthColor(t) {
  const c = new THREE.Color()
  if (t < 0.5) c.copy(cA).lerp(cB, t * 2)
  else c.copy(cB).lerp(cC, (t - 0.5) * 2)
  return c
}

// Deterministic pseudo-random so the network is stable across renders.
function rng(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function Neuron({ index }) {
  const color = useMemo(() => depthColor(index / Math.max(1, COUNT - 1)), [index])
  const nucleus = useRef()
  const shell = useRef()

  // Dendrites radiating out + scattered internal organelles.
  const { dendriteGeo, organelles, dendritePulse } = useMemo(() => {
    const rand = rng(index * 977 + 13)

    // Dendrites: lines from the membrane outward into space.
    const lines = []
    const tips = []
    const dCount = 14
    for (let i = 0; i < dCount; i++) {
      const dir = new THREE.Vector3(
        rand() * 2 - 1,
        rand() * 2 - 1,
        rand() * 2 - 1,
      ).normalize()
      const start = dir.clone().multiplyScalar(SOMA_R * 0.9)
      const end = dir.clone().multiplyScalar(SOMA_R * (1.6 + rand() * 1.4))
      // a slight kink for an organic branch
      const mid = start.clone().lerp(end, 0.5)
      mid.x += (rand() - 0.5) * 1.2
      mid.y += (rand() - 0.5) * 1.2
      lines.push(start.x, start.y, start.z, mid.x, mid.y, mid.z)
      lines.push(mid.x, mid.y, mid.z, end.x, end.y, end.z)
      tips.push(end)
    }
    const dg = new THREE.BufferGeometry()
    dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lines), 3))

    // Organelles: glowing points inside the soma.
    const orgCount = 60
    const org = new Float32Array(orgCount * 3)
    for (let i = 0; i < orgCount; i++) {
      const r = SOMA_R * 0.75 * Math.cbrt(rand())
      const theta = rand() * Math.PI * 2
      const phi = Math.acos(rand() * 2 - 1)
      org[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      org[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      org[i * 3 + 2] = r * Math.cos(phi)
    }

    // A few pulse points that travel along dendrites.
    const pulse = new Float32Array(tips.length * 3)
    tips.forEach((t, i) => {
      pulse[i * 3] = t.x
      pulse[i * 3 + 1] = t.y
      pulse[i * 3 + 2] = t.z
    })

    return { dendriteGeo: dg, organelles: org, dendritePulse: pulse, tips }
  }, [index])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (nucleus.current) {
      const s = 1 + Math.sin(t * 1.6 + index) * 0.08
      nucleus.current.scale.setScalar(s)
    }
    if (shell.current) {
      shell.current.rotation.y += 0.0015
      shell.current.rotation.x += 0.0008
    }
  })

  return (
    <group position={[0, 0, -index * SPACING]}>
      {/* Translucent membrane — camera passes through this to "enter" */}
      <mesh>
        <sphereGeometry args={[SOMA_R, 48, 48]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.07}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Wireframe membrane lattice */}
      <mesh ref={shell}>
        <icosahedronGeometry args={[SOMA_R, 2]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.22} />
      </mesh>

      {/* Glowing nucleus */}
      <mesh ref={nucleus}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2.4}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      {/* Organelles inside the soma */}
      <Points positions={organelles} stride={3}>
        <PointMaterial
          transparent
          color={color}
          size={0.12}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>

      {/* Dendrites */}
      <lineSegments geometry={dendriteGeo}>
        <lineBasicMaterial
          color={color}
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Synaptic tips */}
      <Points positions={dendritePulse} stride={3}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.18}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>

      {/* Axon reaching toward the next neuron */}
      {index < COUNT - 1 && (
        <mesh position={[0, 0, -SPACING / 2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, SPACING, 8]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.25}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}
    </group>
  )
}

function Dust() {
  const ref = useRef()
  const positions = useMemo(() => {
    const n = 1200
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30
      arr[i * 3 + 1] = (Math.random() - 0.5) * 30
      arr[i * 3 + 2] = -Math.random() * SPACING * COUNT
    }
    return arr
  }, [])
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.z += d * 0.01
  })
  return (
    <group ref={ref}>
      <Points positions={positions} stride={3}>
        <PointMaterial
          transparent
          color="#64748b"
          size={0.04}
          sizeAttenuation
          depthWrite={false}
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  )
}

function Rig({ scroll, pointer }) {
  const { camera } = useThree()
  const eased = useRef(0)
  const totalDepth = (COUNT - 1) * SPACING

  useFrame(() => {
    // Smooth the raw scroll progress for a cinematic glide.
    eased.current += (scroll.current - eased.current) * 0.06
    camera.position.z = CAM_Z - eased.current * totalDepth

    // Gentle mouse parallax.
    camera.position.x += (pointer.current.x * 1.2 - camera.position.x) * 0.04
    camera.position.y += (-pointer.current.y * 1.2 - camera.position.y) * 0.04
    camera.lookAt(0, 0, camera.position.z - 6)
  })

  return null
}

function Scene({ scroll, pointer }) {
  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[6, 6, 6]} intensity={2} color="#22d3ee" />
      <pointLight position={[-6, -4, -10]} intensity={1.6} color="#a855f7" />

      <Dust />
      {navSections.map((s, i) => (
        <Neuron key={s.id} index={i} />
      ))}

      <Rig scroll={scroll} pointer={pointer} />

      <EffectComposer>
        <Bloom
          intensity={1.1}
          luminanceThreshold={0.12}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>

      <fog attach="fog" args={['#05060a', 10, 34]} />
    </>
  )
}

export default function NeuronJourney() {
  const scroll = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scroll.current = max > 0 ? window.scrollY / max : 0
    }
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, CAM_Z], fov: 60 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Scene scroll={scroll} pointer={pointer} />
      </Canvas>
      {/* Subtle vignette so overlaid content stays readable */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(5,6,10,0.75)_100%)]" />
    </div>
  )
}
