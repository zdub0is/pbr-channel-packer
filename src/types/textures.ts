export type MapSlotId =
  | 'baseColor'
  | 'normal'
  | 'metallic'
  | 'roughness'
  | 'ambientOcclusion'

export interface MapSlotConfig {
  id: MapSlotId
  label: string
}

export const MAP_SLOTS: readonly MapSlotConfig[] = [
  { id: 'baseColor', label: 'Base Color' },
  { id: 'normal', label: 'Normal' },
  { id: 'metallic', label: 'Metallic' },
  { id: 'roughness', label: 'Roughness' },
  { id: 'ambientOcclusion', label: 'Ambient Occlusion' },
] as const

export interface LoadedTextureMap {
  fileName: string
  width: number
  height: number
  imageData: ImageData
}

export type TextureMapsState = Record<MapSlotId, LoadedTextureMap | null>

export function createEmptyTextureMaps(): TextureMapsState {
  return {
    baseColor: null,
    normal: null,
    metallic: null,
    roughness: null,
    ambientOcclusion: null,
  }
}
