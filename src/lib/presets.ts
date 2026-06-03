import {
  constantSource,
  createDefaultPackingConfig,
  mapSource,
  type PackingPreset,
} from '../types/packing'

export const PACKING_PRESETS: readonly PackingPreset[] = [
  {
    id: 'unreal-orm',
    label: 'Unreal ORM',
    description: 'R = AO · G = Roughness · B = Metallic',
    config: createDefaultPackingConfig(),
  },
  {
    id: 'unity-metallic-smoothness',
    label: 'Unity Metallic-Smoothness',
    description: 'RGB = Metallic · A = Smoothness (invert roughness)',
    config: {
      r: { source: mapSource('metallic'), invert: false },
      g: { source: mapSource('metallic'), invert: false },
      b: { source: mapSource('metallic'), invert: false },
      a: { source: mapSource('roughness'), invert: true },
    },
  },
  {
    id: 'gltf-metallic-roughness',
    label: 'glTF Metallic-Roughness',
    description: 'G = Roughness · B = Metallic',
    config: {
      r: { source: constantSource(0), invert: false },
      g: { source: mapSource('roughness'), invert: false },
      b: { source: mapSource('metallic'), invert: false },
      a: { source: constantSource(1), invert: false },
    },
  },
] as const

export function getPresetConfig(
  presetId: Exclude<import('../types/packing').PackingPresetId, 'custom'>,
) {
  const preset = PACKING_PRESETS.find((entry) => entry.id === presetId)
  if (!preset) {
    throw new Error(`Unknown preset: ${presetId}`)
  }
  return structuredClone(preset.config)
}
