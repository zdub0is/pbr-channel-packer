import { MAP_SLOTS } from '../types/textures'
import type { MapSlotId, TextureMapsState } from '../types/textures'
import { MapSlotPanel } from './MapSlotPanel'
import { SectionHeader } from './ui/Shared'

interface TextureWorkspaceProps {
  maps: TextureMapsState
  errors: Partial<Record<MapSlotId, string>>
  loadingSlots: Partial<Record<MapSlotId, boolean>>
  onLoad: (slotId: MapSlotId, file: File) => void
  onClear: (slotId: MapSlotId) => void
}

export function TextureWorkspace({
  maps,
  errors,
  loadingSlots,
  onLoad,
  onClear,
}: TextureWorkspaceProps) {
  const loadedCount = MAP_SLOTS.filter((slot) => maps[slot.id] !== null).length

  return (
    <section className="p-4 sm:p-6">
      <SectionHeader
        step={1}
        title="Source maps"
        description={
          loadedCount === 0
            ? 'Upload grayscale or color PBR textures. Each map shows per-channel breakdowns.'
            : `${loadedCount} of ${MAP_SLOTS.length} maps loaded.`
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3">
        {MAP_SLOTS.map((slot) => (
          <MapSlotPanel
            key={slot.id}
            slot={slot}
            texture={maps[slot.id]}
            error={errors[slot.id]}
            loading={loadingSlots[slot.id]}
            onLoad={(file) => onLoad(slot.id, file)}
            onClear={() => onClear(slot.id)}
          />
        ))}
      </div>
    </section>
  )
}
