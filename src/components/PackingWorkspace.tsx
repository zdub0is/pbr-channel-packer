import { useState } from 'react'
import { exportImageDataAsPng } from '../lib/exportPng'
import type { PackResult } from '../lib/packImage'
import { getPresetById } from '../lib/presets'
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
import { EmptyState, SectionHeader } from './ui/Shared'

interface PackingWorkspaceProps {
  presetId: PackingPresetId
  config: PackingConfig
  packResult: PackResult
  updateChannel: (
    channelId: OutputChannelId,
    update: Partial<OutputChannelConfig>,
  ) => void
}

export function PackingWorkspace({
  presetId,
  config,
  packResult,
  updateChannel,
}: PackingWorkspaceProps) {
  const [exportError, setExportError] = useState<string | null>(null)
  const [exporting, setExporting] = useState(false)

  const activePreset =
    presetId === 'custom' ? null : getPresetById(presetId)

  const handleExport = async () => {
    setExportError(null)
    if (!packResult.ok) {
      setExportError(packResult.error)
      return
    }

    setExporting(true)
    try {
      const suffix = presetId === 'custom' ? 'packed' : presetId
      await exportImageDataAsPng(packResult.imageData, `${suffix}.png`)
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Export failed.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <section className="border-t border-neutral-800 p-4 sm:p-6">
      <SectionHeader
        step={2}
        title="Channel mapping & export"
        description={
          activePreset
            ? `${activePreset.label} — adjust individual channels or invert for smoothness.`
            : 'Custom channel assignment. Switch an engine preset above to start from a template.'
        }
      />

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

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => void handleExport()}
          disabled={!packResult.ok || exporting}
          className="rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 transition-opacity enabled:hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {exporting ? 'Exporting…' : 'Export PNG'}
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

      {packResult.ok ? (
        <div className="space-y-3 rounded-xl border border-neutral-800 bg-neutral-900/40 p-4">
          <p className="text-xs text-neutral-500">
            Packed preview · {packResult.imageData.width}×{packResult.imageData.height}
          </p>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950">
            <ImageDataCanvas
              imageData={packResult.imageData}
              label="Packed texture preview"
              className="max-h-44 w-full object-contain"
            />
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-neutral-500">Packed channels</p>
            <ChannelPreviews imageData={packResult.imageData} />
          </div>
        </div>
      ) : (
        <EmptyState
          title="No packed texture yet"
          description="Load the source maps required by your engine preset, then the packed preview and export will appear here."
        />
      )}
    </section>
  )
}
