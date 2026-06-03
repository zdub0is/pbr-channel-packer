import type { ChannelId } from './channels'
import type { ChannelSource, PackingConfig } from '../types/packing'
import type { TextureMapsState } from '../types/textures'

const CHANNEL_OFFSET: Record<ChannelId, number> = {
  r: 0,
  g: 1,
  b: 2,
  a: 3,
}

export type PackResult =
  | { ok: true; imageData: ImageData }
  | { ok: false; error: string }

function sampleMapChannel(
  imageData: ImageData,
  outX: number,
  outY: number,
  outWidth: number,
  outHeight: number,
  channel: ChannelId,
): number {
  const srcX = Math.min(
    imageData.width - 1,
    Math.floor((outX / outWidth) * imageData.width),
  )
  const srcY = Math.min(
    imageData.height - 1,
    Math.floor((outY / outHeight) * imageData.height),
  )
  const index = (srcY * imageData.width + srcX) * 4 + CHANNEL_OFFSET[channel]
  return imageData.data[index] ?? 0
}

function resolveSourceValue(
  maps: TextureMapsState,
  source: ChannelSource,
  outX: number,
  outY: number,
  outWidth: number,
  outHeight: number,
): number | null {
  if (source.kind === 'constant') {
    return source.value === 1 ? 255 : 0
  }

  const map = maps[source.mapSlot]
  if (!map) {
    return null
  }

  return sampleMapChannel(
    map.imageData,
    outX,
    outY,
    outWidth,
    outHeight,
    source.channel,
  )
}

function getOutputDimensions(
  maps: TextureMapsState,
  config: PackingConfig,
): { width: number; height: number } | null {
  let maxWidth = 0
  let maxHeight = 0

  for (const channelConfig of Object.values(config)) {
    const { source } = channelConfig
    if (source.kind !== 'map') continue
    const map = maps[source.mapSlot]
    if (!map) continue
    maxWidth = Math.max(maxWidth, map.width)
    maxHeight = Math.max(maxHeight, map.height)
  }

  if (maxWidth === 0 || maxHeight === 0) {
    return null
  }

  return { width: maxWidth, height: maxHeight }
}

export function packChannels(
  maps: TextureMapsState,
  config: PackingConfig,
): PackResult {
  const dimensions = getOutputDimensions(maps, config)
  if (!dimensions) {
    return { ok: false, error: 'Load at least one source map used by the packing config.' }
  }

  const { width, height } = dimensions
  const imageData = new ImageData(width, height)
  const output = imageData.data
  const channels: ChannelId[] = ['r', 'g', 'b', 'a']

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const pixelIndex = (y * width + x) * 4

      for (let channelIndex = 0; channelIndex < channels.length; channelIndex += 1) {
        const channelId = channels[channelIndex]!
        const channelConfig = config[channelId]
        const rawValue = resolveSourceValue(
          maps,
          channelConfig.source,
          x,
          y,
          width,
          height,
        )

        if (rawValue === null) {
          const label =
            channelConfig.source.kind === 'map'
              ? channelConfig.source.mapSlot
              : channelId
          return {
            ok: false,
            error: `Missing source map for output ${channelId.toUpperCase()} (${label}).`,
          }
        }

        output[pixelIndex + channelIndex] = channelConfig.invert
          ? 255 - rawValue
          : rawValue
      }
    }
  }

  return { ok: true, imageData }
}
