import { Suspense, useEffect, useMemo } from 'react'
import { useLoader } from '@react-three/fiber'
import { Center, Clone } from '@react-three/drei'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import type { PreviewMaterialMaps } from '../lib/previewMaps'
import type { PreviewTarget } from '../types/preview'
import { PbrMaterial } from './PbrMaterial'

interface PreviewSphereProps {
  maps: PreviewMaterialMaps
}

export function PreviewSphere({ maps }: PreviewSphereProps) {
  return (
    <mesh>
      <sphereGeometry args={[1, 64, 64]} />
      <PbrMaterial maps={maps} />
    </mesh>
  )
}

interface LoadedGltfModelProps {
  url: string
  maps: PreviewMaterialMaps
}

function LoadedGltfModel({ url, maps }: LoadedGltfModelProps) {
  const gltf = useLoader(GLTFLoader, url)
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene])

  useEffect(() => {
    return () => {
      useLoader.clear(GLTFLoader, url)
    }
  }, [url])

  return (
    <Center>
      <Clone object={scene} inject={<PbrMaterial maps={maps} />} />
    </Center>
  )
}

function PreviewFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.85, 24, 24]} />
      <meshStandardMaterial color="#525252" wireframe />
    </mesh>
  )
}

interface PreviewModelProps {
  target: PreviewTarget
  maps: PreviewMaterialMaps
}

export function PreviewModel({ target, maps }: PreviewModelProps) {
  if (target.kind === 'sphere') {
    return <PreviewSphere maps={maps} />
  }

  return (
    <Suspense fallback={<PreviewFallback />}>
      <LoadedGltfModel url={target.url} maps={maps} />
    </Suspense>
  )
}
