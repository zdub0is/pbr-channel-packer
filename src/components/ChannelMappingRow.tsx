import type { ChannelId } from '../lib/channels'
import { CHANNEL_LABELS } from '../lib/channels'
import { MAP_SLOTS } from '../types/textures'
import type {
  ChannelSource,
  OutputChannelConfig,
  OutputChannelId,
} from '../types/packing'

interface ChannelMappingRowProps {
  channelId: OutputChannelId
  config: OutputChannelConfig
  onChange: (update: Partial<OutputChannelConfig>) => void
}

const SOURCE_OPTIONS: readonly {
  value: string
  label: string
  source: ChannelSource
}[] = [
  { value: 'constant-0', label: 'Constant 0 (black)', source: { kind: 'constant', value: 0 } },
  { value: 'constant-1', label: 'Constant 1 (white)', source: { kind: 'constant', value: 1 } },
  ...MAP_SLOTS.map((slot) => ({
    value: `map-${slot.id}`,
    label: slot.label,
    source: { kind: 'map' as const, mapSlot: slot.id, channel: 'r' as ChannelId },
  })),
]

function sourceToValue(source: ChannelSource): string {
  if (source.kind === 'constant') {
    return source.value === 0 ? 'constant-0' : 'constant-1'
  }
  return `map-${source.mapSlot}`
}

export function ChannelMappingRow({
  channelId,
  config,
  onChange,
}: ChannelMappingRowProps) {
  const label = CHANNEL_LABELS.find((entry) => entry.id === channelId)?.label ?? channelId
  const isMapSource = config.source.kind === 'map'

  return (
    <div className="grid gap-3 rounded-lg border border-neutral-800 bg-neutral-900/40 p-3 sm:grid-cols-[auto_1fr_auto] sm:items-center">
      <span className="w-8 text-sm font-semibold text-neutral-300">{label}</span>

      <div className="space-y-2">
        <select
          value={sourceToValue(config.source)}
          onChange={(event) => {
            const option = SOURCE_OPTIONS.find((entry) => entry.value === event.target.value)
            if (!option) return

            if (option.source.kind === 'map') {
              const channel =
                config.source.kind === 'map' &&
                config.source.mapSlot === option.source.mapSlot
                  ? config.source.channel
                  : 'r'
              onChange({
                source: { ...option.source, channel },
              })
              return
            }

            onChange({ source: option.source })
          }}
          className="w-full rounded border border-neutral-700 bg-neutral-950 px-2 py-1.5 text-sm text-neutral-200"
        >
          {SOURCE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {isMapSource && (
          <div className="flex flex-wrap gap-1">
            {CHANNEL_LABELS.map(({ id, label: channelLabel }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (config.source.kind !== 'map') return
                  onChange({
                    source: { ...config.source, channel: id },
                  })
                }}
                className={`rounded px-2 py-0.5 text-xs font-medium transition-colors ${
                  config.source.kind === 'map' && config.source.channel === id
                    ? 'bg-neutral-200 text-neutral-950'
                    : 'bg-neutral-800 text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {channelLabel}
              </button>
            ))}
          </div>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-neutral-400">
        <input
          type="checkbox"
          checked={config.invert}
          onChange={(event) => onChange({ invert: event.target.checked })}
          className="rounded border-neutral-600 bg-neutral-950"
        />
        Invert
      </label>
    </div>
  )
}
