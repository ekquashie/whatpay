import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { Line, OrbitControls, Stars } from "@react-three/drei"
import * as THREE from "three"
import { Line2, LineMaterial } from "three-stdlib"

import earthCloudsMapUrl from "@/assets/textures/earth-clouds.png?url"
import earthDayMapUrl from "@/assets/textures/earth-day.jpg?url"
import earthNormalMapUrl from "@/assets/textures/earth-normal.jpg?url"
import earthSpecularMapUrl from "@/assets/textures/earth-specular.jpg?url"

type Route = {
  from: [number, number]
  to: [number, number]
  color: string
}

const routes: Route[] = [
  { from: [5.6037, -0.187], to: [9.0765, 7.3986], color: "#34d399" }, // Ghana ↔ Nigeria
  { from: [5.6037, -0.187], to: [-1.2921, 36.8219], color: "#60a5fa" }, // Ghana ↔ Kenya
  { from: [5.6037, -0.187], to: [-26.2041, 28.0473], color: "#facc15" }, // Ghana ↔ South Africa
  { from: [3.3792, -0.7498], to: [51.5099, -0.1181], color: "#f87171" }, // Ghana ↔ UK
]

const radius = 1.8
const arcSegments = 120

function latLngToVector3(lat: number, lng: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  const x = -(r * Math.sin(phi) * Math.cos(theta))
  const z = r * Math.sin(phi) * Math.sin(theta)
  const y = r * Math.cos(phi)
  return new THREE.Vector3(x, y, z)
}

function generateArcPoints(route: Route) {
  const start = latLngToVector3(route.from[0], route.from[1], radius)
  const end = latLngToVector3(route.to[0], route.to[1], radius)
  const points: THREE.Vector3[] = []
  for (let i = 0; i <= arcSegments; i += 1) {
    const t = i / arcSegments
    const intermediate = start.clone().lerp(end, t).normalize()
    const elevation = Math.sin(Math.PI * t) * (route.color === "#f87171" ? 0.9 : 0.6)
    points.push(intermediate.multiplyScalar(radius + elevation))
  }
  return points
}

function AnimatedRoute({ color, points }: { color: string; points: THREE.Vector3[] }) {
  const lineRef = useRef<Line2>(null)

  useFrame((_, delta) => {
    if (!lineRef.current) return
    const material = lineRef.current.material as LineMaterial
    material.dashOffset -= delta * 0.25
  })

  return (
    <Line
      ref={lineRef}
      points={points}
      color={color}
      lineWidth={1.8}
      dashed
      dashSize={0.4}
      gapSize={0.6}
      toneMapped={false}
      transparent
      opacity={0.85}
    />
  )
}

function CorridorMarkers() {
  return (
    <group>
      {routes.map((route, index) => {
        const start = latLngToVector3(route.from[0], route.from[1], radius).multiplyScalar(1.02)
        const end = latLngToVector3(route.to[0], route.to[1], radius).multiplyScalar(1.02)

        return (
          <group key={`marker-${index}`}>
            <mesh position={start}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial
                color={route.color}
                emissive={route.color}
                emissiveIntensity={1.4}
                toneMapped={false}
              />
            </mesh>
            <mesh position={end}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial
                color={route.color}
                emissive={route.color}
                emissiveIntensity={1.4}
                toneMapped={false}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function GlobeRoutes() {
  const lines = useMemo(
    () => routes.map((route) => ({ route, points: generateArcPoints(route) })),
    []
  )

  return (
    <group>
      {lines.map(({ route, points }, index) => (
        <AnimatedRoute key={route.color + index} color={route.color} points={points} />
      ))}
      <CorridorMarkers />
    </group>
  )
}

function Atmosphere() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {},
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.55 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.5);
            gl_FragColor = vec4(0.0, 0.95, 0.7, 1.0) * intensity;
          }
        `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
      }),
    []
  )

  return (
    <mesh scale={1.16}>
      <sphereGeometry args={[radius, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

function Earth() {
  const [colorMap, normalMap, specularMap, cloudsMap] = useLoader(THREE.TextureLoader, [
    earthDayMapUrl,
    earthNormalMapUrl,
    earthSpecularMapUrl,
    earthCloudsMapUrl,
  ])

  useEffect(() => {
    colorMap.colorSpace = THREE.SRGBColorSpace
    cloudsMap.colorSpace = THREE.SRGBColorSpace
  }, [colorMap, cloudsMap])

  const earthRef = useRef<THREE.Mesh>(null)
  const cloudsRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.12
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.18
    }
  })

  return (
    <group>
      <mesh ref={cloudsRef} scale={1.03}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshPhongMaterial
          map={cloudsMap}
          depthWrite={false}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={earthRef}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshPhongMaterial
          map={colorMap}
          normalMap={normalMap}
          specularMap={specularMap}
          shininess={20}
        />
      </mesh>
    </group>
  )
}

function RotatingGlobe() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      <Atmosphere />
      <Earth />
      <GlobeRoutes />
    </group>
  )
}

export function GlobeScene() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent shadow-[0_0_60px_rgba(16,185,129,0.25)]">
      {isClient ? (
        <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} shadows dpr={[1, 2]}>
          <color attach="background" args={["#01090c"]} />
          <ambientLight intensity={0.35} />
          <directionalLight position={[8, 5, 6]} intensity={1} color="#8bd5cf" />
          <pointLight position={[-6, -4, -2]} intensity={0.8} color="#22c55e" />
          <Suspense fallback={null}>
            <RotatingGlobe />
          </Suspense>
          <Stars radius={18} depth={40} count={3600} factor={0.5} saturation={0} fade speed={1} />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
        </Canvas>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[#01090c] text-xs uppercase tracking-[0.3em] text-emerald-300/40">
          Initialising globe…
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-emerald-500/20" />
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 via-transparent to-transparent" />
    </div>
  )
}
