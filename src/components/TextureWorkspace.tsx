import { MAP_SLOTS } from '../types/textures'
import type { MapSlotId, TextureMapsState } from '../types/textures'
import { MapSlotPanel } from './MapSlotPanel'

interface TextureWorkspaceProps {
  maps: TextureMapsState
  errors: Partial<Record<MapSlotId, string>>
  onLoad: (slotId: MapSlotId, file: File) => void
  onClear: (slotId: MapSlotId) => void
}

export function TextureWorkspace({
  maps,
  errors,
  onLoad,
  onClear,
}: TextureWorkspaceProps) {
  return (
    <div className="grid gap-4 p-6 sm:grid-cols-2 xl:grid-cols-3">
      {MAP_SLOTS.map((slot) => (
        <MapSlotPanel
          key={slot.id}
          slot={slot}
          texture={maps[slot.id]}
          error={errors[slot.id]}
          onLoad={(file) => onLoad(slot.id, file)}
          onClear={() => onClear(slot.id)}
        />
      ))}
    </div>
  )
}
