import { useId, useState } from 'react'
import type { LoadedTextureMap, MapSlotConfig } from '../types/textures'
import { ChannelPreviews } from './ChannelPreviews'
import { ImageDataCanvas } from './ImageDataCanvas'

interface MapSlotPanelProps {
  slot: MapSlotConfig
  texture: LoadedTextureMap | null
  error: string | undefined
  onLoad: (file: File) => void
  onClear: () => void
}

export function MapSlotPanel({
  slot,
  texture,
  error,
  onLoad,
  onClear,
}: MapSlotPanelProps) {
  const inputId = useId()
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0]
    if (file) onLoad(file)
  }

  return (
    <section className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-medium text-neutral-200">{slot.label}</h2>
        {texture && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-neutral-500 transition-colors hover:text-neutral-300"
          >
            Clear
          </button>
        )}
      </div>

      {!texture ? (
        <label
          htmlFor={inputId}
          onDragEnter={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragOver(false)
            handleFiles(e.dataTransfer.files)
          }}
          className={`flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-6 text-center transition-colors ${
            dragOver
              ? 'border-neutral-500 bg-neutral-800/80'
              : 'border-neutral-700 bg-neutral-900 hover:border-neutral-600'
          }`}
        >
          <span className="text-sm text-neutral-300">
            Drop image here or click to browse
          </span>
          <span className="mt-1 text-xs text-neutral-500">PNG, JPG, WebP</span>
        </label>
      ) : (
        <div className="space-y-3">
          <p className="truncate text-xs text-neutral-500" title={texture.fileName}>
            {texture.fileName} · {texture.width}×{texture.height}
          </p>
          <div>
            <p className="mb-1 text-xs font-medium text-neutral-500">Full map</p>
            <div className="overflow-hidden rounded border border-neutral-800 bg-neutral-900">
              <ImageDataCanvas
                imageData={texture.imageData}
                label={`${slot.label} full preview`}
                className="max-h-40 w-full object-contain"
              />
            </div>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-neutral-500">Channels</p>
            <ChannelPreviews imageData={texture.imageData} />
          </div>
        </div>
      )}

      <input
        id={inputId}
        type="file"
        accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
        className="sr-only"
        onChange={(e) => {
          handleFiles(e.target.files)
          e.target.value = ''
        }}
      />

      {error && (
        <p className="mt-2 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </section>
  )
}
