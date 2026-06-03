import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'

function Sphere() {
  return (
    <mesh>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial metalness={0.25} roughness={0.35} />
    </mesh>
  )
}

export function PreviewScene() {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0, 3.5], fov: 45 }}
    >
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} />
      <Sphere />
      <OrbitControls enableDamping />
      <Environment preset="city" />
    </Canvas>
  )
}
