import { PACKING_PRESETS } from '../lib/presets'
import type { PackingPresetId } from '../types/packing'
import { ChipButton } from './ui/Shared'

interface EnginePresetBarProps {
  presetId: PackingPresetId
  onSelect: (presetId: Exclude<PackingPresetId, 'custom'>) => void
}

export function EnginePresetBar({ presetId, onSelect }: EnginePresetBarProps) {
  return (
    <div className="border-b border-neutral-800 bg-neutral-950/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            Engine target
          </p>
          <p className="mt-0.5 text-sm text-neutral-400">
            Choose how channels are packed for your renderer.
          </p>
        </div>
        <div
          className="grid gap-2 sm:grid-cols-3"
          role="tablist"
          aria-label="Engine packing presets"
        >
          {PACKING_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              role="tab"
              aria-selected={presetId === preset.id}
              onClick={() => onSelect(preset.id)}
              className={`rounded-xl border px-4 py-3 text-left transition-all ${
                presetId === preset.id
                  ? 'border-neutral-400 bg-neutral-800 shadow-sm shadow-neutral-900/50 ring-1 ring-neutral-600'
                  : 'border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 hover:bg-neutral-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                    preset.badgeClass
                  }`}
                >
                  {preset.engine}
                </span>
                <span className="text-sm font-medium text-neutral-100">
                  {preset.shortLabel}
                </span>
              </span>
              <span className="mt-1 block text-xs leading-snug text-neutral-500">
                {preset.description}
              </span>
            </button>
          ))}
        </div>
        {presetId === 'custom' && (
          <ChipButton active className="self-start lg:self-center">
            Custom mapping
          </ChipButton>
        )}
      </div>
    </div>
  )
}
