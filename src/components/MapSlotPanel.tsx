import { useId, useState } from 'react'
import type { LoadedTextureMap, MapSlotConfig } from '../types/textures'
import { ChannelPreviews } from './ChannelPreviews'
import { ImageDataCanvas } from './ImageDataCanvas'
import { LoadingSpinner } from './ui/Shared'

interface MapSlotPanelProps {
  slot: MapSlotConfig
  texture: LoadedTextureMap | null
  error: string | undefined
  loading?: boolean
  onLoad: (file: File) => void
  onClear: () => void
}

export function MapSlotPanel({
  slot,
  texture,
  error,
  loading = false,
  onLoad,
  onClear,
}: MapSlotPanelProps) {
  const inputId = useId()
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0]
    if (file && !loading) onLoad(file)
  }

  return (
    <section className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-neutral-200">{slot.label}</h3>
        {texture && !loading && (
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
          onDragEnter={(event) => {
            event.preventDefault()
            if (!loading) setDragOver(true)
          }}
          onDragOver={(event) => {
            event.preventDefault()
            if (!loading) setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(event) => {
            event.preventDefault()
            setDragOver(false)
            handleFiles(event.dataTransfer.files)
          }}
          className={`relative flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-6 text-center transition-colors ${
            loading
              ? 'cursor-wait border-neutral-700 bg-neutral-900/80'
              : dragOver
                ? 'border-neutral-500 bg-neutral-800/80'
                : error
                  ? 'border-red-900/60 bg-red-950/20 hover:border-red-800'
                  : 'border-neutral-700 bg-neutral-950/50 hover:border-neutral-600'
          }`}
        >
          {loading ? (
            <LoadingSpinner label="Decoding image…" />
          ) : (
            <>
              <span className="text-sm text-neutral-300">
                Drop image here or click to browse
              </span>
              <span className="mt-1 text-xs text-neutral-500">PNG, JPG, WebP · max 32 MB</span>
            </>
          )}
        </label>
      ) : (
        <div className="space-y-3">
          <p className="truncate text-xs text-neutral-500" title={texture.fileName}>
            {texture.fileName} · {texture.width}×{texture.height}
          </p>
          <div>
            <p className="mb-1 text-xs font-medium text-neutral-500">Full map</p>
            <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950">
              <ImageDataCanvas
                imageData={texture.imageData}
                label={`${slot.label} full preview`}
                className="max-h-36 w-full object-contain"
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
        disabled={loading}
        onChange={(event) => {
          handleFiles(event.target.files)
          event.target.value = ''
        }}
      />

      {error && !loading && (
        <p className="mt-2 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </section>
  )
}
