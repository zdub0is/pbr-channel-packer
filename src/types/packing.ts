import type { ChannelId } from '../lib/channels'
import type { MapSlotId } from './textures'

export type OutputChannelId = ChannelId

export type ChannelSource =
  | { kind: 'map'; mapSlot: MapSlotId; channel: ChannelId }
  | { kind: 'constant'; value: 0 | 1 }

export interface OutputChannelConfig {
  source: ChannelSource
  invert: boolean
}

export type PackingConfig = Record<OutputChannelId, OutputChannelConfig>

export type PackingPresetId =
  | 'custom'
  | 'unreal-orm'
  | 'unity-metallic-smoothness'
  | 'gltf-metallic-roughness'

export interface PackingPreset {
  id: Exclude<PackingPresetId, 'custom'>
  label: string
  shortLabel: string
  engine: string
  badgeClass: string
  description: string
  config: PackingConfig
}

export const OUTPUT_CHANNEL_IDS: readonly OutputChannelId[] = [
  'r',
  'g',
  'b',
  'a',
] as const

export function createDefaultPackingConfig(): PackingConfig {
  return {
    r: {
      source: { kind: 'map', mapSlot: 'ambientOcclusion', channel: 'r' },
      invert: false,
    },
    g: {
      source: { kind: 'map', mapSlot: 'roughness', channel: 'r' },
      invert: false,
    },
    b: {
      source: { kind: 'map', mapSlot: 'metallic', channel: 'r' },
      invert: false,
    },
    a: {
      source: { kind: 'constant', value: 1 },
      invert: false,
    },
  }
}

export function mapSource(
  mapSlot: MapSlotId,
  channel: ChannelId = 'r',
): ChannelSource {
  return { kind: 'map', mapSlot, channel }
}

export function constantSource(value: 0 | 1): ChannelSource {
  return { kind: 'constant', value }
}
