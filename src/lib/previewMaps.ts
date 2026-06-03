import { extractChannelGrayscale, type ChannelId } from '../lib/channels'
import type { PackResult } from '../lib/packImage'
import type { PackingConfig } from '../types/packing'
import type { MapSlotId, TextureMapsState } from '../types/textures'

export interface PreviewMaterialMaps {
  baseColor: ImageData | null
  normal: ImageData | null
  metalness: ImageData | null
  roughness: ImageData | null
  ao: ImageData | null
}

function findOutputChannelForMapSlot(
  config: PackingConfig,
  mapSlot: MapSlotId,
): ChannelId | null {
  for (const [outputChannel, channelConfig] of Object.entries(config)) {
    const { source } = channelConfig
    if (source.kind === 'map' && source.mapSlot === mapSlot) {
      return outputChannel as ChannelId
    }
  }
  return null
}

function resolveFromPacked(
  packResult: PackResult,
  config: PackingConfig,
  mapSlot: MapSlotId,
): ImageData | null {
  if (!packResult.ok) return null

  const outputChannel = findOutputChannelForMapSlot(config, mapSlot)
  if (!outputChannel) return null

  return extractChannelGrayscale(packResult.imageData, outputChannel)
}

export function resolvePreviewMaterialMaps(
  maps: TextureMapsState,
  packResult: PackResult,
  config: PackingConfig,
): PreviewMaterialMaps {
  return {
    baseColor: maps.baseColor?.imageData ?? null,
    normal: maps.normal?.imageData ?? null,
    metalness:
      maps.metallic?.imageData ??
      resolveFromPacked(packResult, config, 'metallic'),
    roughness:
      maps.roughness?.imageData ??
      resolveFromPacked(packResult, config, 'roughness'),
    ao:
      maps.ambientOcclusion?.imageData ??
      resolveFromPacked(packResult, config, 'ambientOcclusion'),
  }
}
