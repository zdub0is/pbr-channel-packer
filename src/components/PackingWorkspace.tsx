import { useState } from 'react'
import { exportImageDataAsPng } from '../lib/exportPng'
import type { PackResult } from '../lib/packImage'
import { PACKING_PRESETS } from '../lib/presets'
import { OUTPUT_CHANNEL_IDS } from '../types/packing'
import type {
  OutputChannelConfig,
  OutputChannelId,
  PackingConfig,
  PackingPresetId,
} from '../types/packing'
import { ChannelMappingRow } from './ChannelMappingRow'
import { ChannelPreviews } from './ChannelPreviews'
import { ImageDataCanvas } from './ImageDataCanvas'

interface PackingWorkspaceProps {
  presetId: PackingPresetId
  config: PackingConfig
  packResult: PackResult
  applyPreset: (presetId: Exclude<PackingPresetId, 'custom'>) => void
  updateChannel: (
    channelId: OutputChannelId,
    update: Partial<OutputChannelConfig>,
  ) => void
}

export function PackingWorkspace({
  presetId,
  config,
  packResult,
  applyPreset,
  updateChannel,
}: PackingWorkspaceProps) {
  const [exportError, setExportError] = useState<string | null>(null)

  const handleExport = async () => {
    setExportError(null)
    if (!packResult.ok) {
      setExportError(packResult.error)
      return
    }

    try {
      const suffix = presetId === 'custom' ? 'packed' : presetId
      await exportImageDataAsPng(packResult.imageData, `${suffix}.png`)
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Export failed.')
    }
  }

  return (
    <section className="border-t border-neutral-800 p-6">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-neutral-100">Channel packing</h2>
        <p className="mt-1 text-sm text-neutral-400">
          Assign output channels, apply a preset, invert where needed, and export PNG.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {PACKING_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset.id)}
            className={`rounded-lg border px-3 py-2 text-left transition-colors ${
              presetId === preset.id
                ? 'border-neutral-500 bg-neutral-800 text-neutral-100'
                : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700'
            }`}
          >
            <span className="block text-sm font-medium">{preset.label}</span>
            <span className="block text-xs text-neutral-500">{preset.description}</span>
          </button>
        ))}
        {presetId === 'custom' && (
          <span className="self-center rounded-full border border-neutral-700 px-2 py-1 text-xs text-neutral-400">
            Custom mapping
          </span>
        )}
      </div>

      <div className="mb-6 space-y-2">
        {OUTPUT_CHANNEL_IDS.map((channelId) => (
          <ChannelMappingRow
            key={channelId}
            channelId={channelId}
            config={config[channelId]}
            onChange={(update) => updateChannel(channelId, update)}
          />
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => void handleExport()}
          disabled={!packResult.ok}
          className="rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 transition-opacity enabled:hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Export PNG
        </button>
        {!packResult.ok && (
          <p className="text-sm text-amber-400/90" role="status">
            {packResult.error}
          </p>
        )}
        {exportError && (
          <p className="text-sm text-red-400" role="alert">
            {exportError}
          </p>
        )}
      </div>

      {packResult.ok && (
        <div className="space-y-3 rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
          <p className="text-xs text-neutral-500">
            Packed preview · {packResult.imageData.width}×{packResult.imageData.height}
          </p>
          <div className="overflow-hidden rounded border border-neutral-800 bg-neutral-900">
            <ImageDataCanvas
              imageData={packResult.imageData}
              label="Packed texture preview"
              className="max-h-48 w-full object-contain"
            />
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-neutral-500">Packed channels</p>
            <ChannelPreviews imageData={packResult.imageData} />
          </div>
        </div>
      )}
    </section>
  )
}
