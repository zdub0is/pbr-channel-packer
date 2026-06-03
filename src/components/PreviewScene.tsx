import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import type { PreviewMaterialMaps } from '../lib/previewMaps'
import type { EnvironmentPresetId, PreviewTarget } from '../types/preview'
import { PreviewModel } from './PreviewModel'

interface PreviewSceneProps {
  target: PreviewTarget
  maps: PreviewMaterialMaps
  environment: EnvironmentPresetId
}

export function PreviewScene({
  target,
  maps,
  environment,
}: PreviewSceneProps) {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0, 3.5], fov: 45 }}
    >
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} />
      <PreviewModel target={target} maps={maps} />
      <OrbitControls enableDamping makeDefault />
      <Environment preset={environment} />
    </Canvas>
  )
}
