export type ChannelId = 'r' | 'g' | 'b' | 'a'

const CHANNEL_OFFSET: Record<ChannelId, number> = {
  r: 0,
  g: 1,
  b: 2,
  a: 3,
}

export function extractChannelGrayscale(
  source: ImageData,
  channel: ChannelId,
): ImageData {
  const { width, height, data } = source
  const out = new ImageData(width, height)
  const dest = out.data
  const offset = CHANNEL_OFFSET[channel]

  for (let i = 0; i < data.length; i += 4) {
    const value = data[i + offset] ?? 0
    dest[i] = value
    dest[i + 1] = value
    dest[i + 2] = value
    dest[i + 3] = 255
  }

  return out
}

export const CHANNEL_LABELS: readonly { id: ChannelId; label: string }[] = [
  { id: 'r', label: 'R' },
  { id: 'g', label: 'G' },
  { id: 'b', label: 'B' },
  { id: 'a', label: 'A' },
] as const
