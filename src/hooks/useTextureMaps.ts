import { useCallback, useState } from 'react'
import { decodeImageFile } from '../lib/imageDecode'
import {
  createEmptyTextureMaps,
  type MapSlotId,
  type TextureMapsState,
} from '../types/textures'

export function useTextureMaps() {
  const [maps, setMaps] = useState<TextureMapsState>(createEmptyTextureMaps)
  const [errors, setErrors] = useState<Partial<Record<MapSlotId, string>>>({})

  const loadMap = useCallback(async (slotId: MapSlotId, file: File) => {
    try {
      const loaded = await decodeImageFile(file)
      setMaps((prev) => ({ ...prev, [slotId]: loaded }))
      setErrors((prev) => {
        const next = { ...prev }
        delete next[slotId]
        return next
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load image.'
      setErrors((prev) => ({ ...prev, [slotId]: message }))
    }
  }, [])

  const clearMap = useCallback((slotId: MapSlotId) => {
    setMaps((prev) => ({ ...prev, [slotId]: null }))
    setErrors((prev) => {
      const next = { ...prev }
      delete next[slotId]
      return next
    })
  }, [])

  return { maps, errors, loadMap, clearMap }
}
