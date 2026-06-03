import { useTextureMaps } from '../hooks/useTextureMaps'
import { MAP_SLOTS } from '../types/textures'
import { MapSlotPanel } from './MapSlotPanel'

export function TextureWorkspace() {
  const { maps, errors, loadMap, clearMap } = useTextureMaps()

  return (
    <div className="grid gap-4 p-6 sm:grid-cols-2 xl:grid-cols-3">
      {MAP_SLOTS.map((slot) => (
        <MapSlotPanel
          key={slot.id}
          slot={slot}
          texture={maps[slot.id]}
          error={errors[slot.id]}
          onLoad={(file) => void loadMap(slot.id, file)}
          onClear={() => clearMap(slot.id)}
        />
      ))}
    </div>
  )
}
