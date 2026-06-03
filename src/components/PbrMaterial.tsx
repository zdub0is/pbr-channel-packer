import { useImageDataTexture } from '../hooks/useImageDataTexture'
import type { PreviewMaterialMaps } from '../lib/previewMaps'

interface PbrMaterialProps {
  maps: PreviewMaterialMaps
}

export function PbrMaterial({ maps }: PbrMaterialProps) {
  const colorMap = useImageDataTexture(maps.baseColor, { colorSpace: 'srgb' })
  const normalMap = useImageDataTexture(maps.normal)
  const metalnessMap = useImageDataTexture(maps.metalness)
  const roughnessMap = useImageDataTexture(maps.roughness)
  const aoMap = useImageDataTexture(maps.ao)

  return (
    <meshStandardMaterial
      map={colorMap}
      normalMap={normalMap}
      metalnessMap={metalnessMap}
      roughnessMap={roughnessMap}
      aoMap={aoMap}
      metalness={metalnessMap ? 1 : 0.25}
      roughness={roughnessMap ? 1 : 0.35}
      aoMapIntensity={aoMap ? 1 : 0}
      normalScale={[1, 1]}
    />
  )
}
