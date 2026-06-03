import { useMemo } from 'react'
import { CHANNEL_LABELS, extractChannelGrayscale } from '../lib/channels'
import { ImageDataCanvas } from './ImageDataCanvas'

interface ChannelPreviewsProps {
  imageData: ImageData
}

export function ChannelPreviews({ imageData }: ChannelPreviewsProps) {
  const channels = useMemo(
    () =>
      CHANNEL_LABELS.map(({ id, label }) => ({
        id,
        label,
        data: extractChannelGrayscale(imageData, id),
      })),
    [imageData],
  )

  return (
    <div className="grid grid-cols-4 gap-2">
      {channels.map(({ id, label, data }) => (
        <div key={id} className="flex flex-col gap-1">
          <span className="text-center text-xs font-medium text-neutral-500">
            {label}
          </span>
          <div className="overflow-hidden rounded border border-neutral-800 bg-neutral-900">
            <ImageDataCanvas
              imageData={data}
              label={`${label} channel`}
              className="aspect-square w-full object-contain"
            />
          </div>
        </div>
      ))}
    </div>
  )
}
