export type EnvironmentPresetId =
  | 'city'
  | 'studio'
  | 'sunset'
  | 'warehouse'

export const ENVIRONMENT_PRESETS: readonly {
  id: EnvironmentPresetId
  label: string
}[] = [
  { id: 'city', label: 'City' },
  { id: 'studio', label: 'Studio' },
  { id: 'sunset', label: 'Sunset' },
  { id: 'warehouse', label: 'Warehouse' },
] as const

export type PreviewTarget =
  | { kind: 'sphere' }
  | { kind: 'gltf'; url: string; fileName: string }
