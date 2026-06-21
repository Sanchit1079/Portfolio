import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

// ---------------------------------------------------------------------------
// A floating neural network: nodes connected by synapse lines, slowly rotating,
// gently reacting to the mouse. Wrapped in drifting starfield particles.
// Designed to be the dark-futuristic "AI" centerpiece behind the hero.
// ---------------------------------------------------------------------------

function buildNetwork(nodeCount, radius) {
  const nodes = []
  for (let i = 0; i < nodeCount; i++) {
    // Distribute on a fuzzy sphere (Fibonacci sphere + jitter)
    const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount)
    const theta = Math.PI * (1 + Math.sqrt(5)) * i
    const r = radius * (0.7 + Math.random() * 0.3)
    nodes.push(
      new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ),
    )
  }

  // Connect each node to its nearest few neighbors (synapses)
  const linePositions = []
  for (let i = 0; i < nodes.length; i++) {
    const dists = []
    for (let j = 0; j < nodes.length; j++) {
      if (i === j) continue
      dists.push([j, nodes[i].distanceTo(nodes[j])])
    }
    dists.sort((a, b) => a[1] - b[1])
    const connections = 2 + Math.floor(Math.random() * 2)
    for (let k = 0; k < connections; k++) {
      const j = dists[k][0]
      if (j > i) {
        linePositions.push(nodes[i].x, nodes[i].y, nodes[i].z)
        linePositions.push(nodes[j].x, nodes[j].y, nodes[j].z)
      }
    }
  }

  const nodePositions = new Float32Array(nodes.length * 3)
  nodes.forEach((n, i) => {
    nodePositions[i * 3] = n.x
    nodePositions[i * 3 + 1] = n.y
    nodePositions[i * 3 + 2] = n.z
  })

  return {
    nodePositions,
    linePositions: new Float32Array(linePositions),
  }
}

function Network({ mouse }) {
  const group = useRef()
  const { nodePositions, linePositions } = useMemo(
    () => buildNetwork(90, 2.6),
    [],
  )

  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    return g
  }, [linePositions])

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.08
    group.current.rotation.x += delta * 0.02
    // Subtle parallax: gently drift the whole network toward the cursor
    group.current.position.x += (mouse.current.x * 0.3 - group.current.position.x) * 0.04
    group.current.position.y += (-mouse.current.y * 0.3 - group.current.position.y) * 0.04
  })

  return (
    <group ref={group}>
      {/* Synapse lines */}
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Nodes */}
      <Points positions={nodePositions} stride={3}>
        <PointMaterial
          transparent
          color="#8b5cf6"
          size={0.09}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      {/* Brighter node cores */}
      <Points positions={nodePositions} stride={3}>
        <PointMaterial
          transparent
          color="#67e8f9"
          size={0.045}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  )
}

function Starfield() {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(800 * 3)
    for (let i = 0; i < arr.length; i++) {
      arr[i] = (Math.random() - 0.5) * 18
    }
    return arr
  }, [])

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.01
  })

  return (
    <group ref={ref}>
      <Points positions={positions} stride={3}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.025}
          sizeAttenuation
          depthWrite={false}
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  )
}

export default function NeuralScene() {
  const mouse = useRef({ x: 0, y: 0 })

  const handlePointerMove = (e) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
  }

  return (
    <div
      className="absolute inset-0 -z-10"
      onPointerMove={handlePointerMove}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.5} />
        <Starfield />
        <Network mouse={mouse} />
        <fog attach="fog" args={['#05060a', 5, 11]} />
      </Canvas>
      {/* Vignette / fade so text stays readable */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-base-900/30 via-transparent to-base-900" />
    </div>
  )
}
