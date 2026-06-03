import { useCallback, useState } from 'react'
import { decodeImageFile, validateImageFile } from '../lib/imageDecode'
import {
  createEmptyTextureMaps,
  type MapSlotId,
  type TextureMapsState,
} from '../types/textures'

export function useTextureMaps() {
  const [maps, setMaps] = useState<TextureMapsState>(createEmptyTextureMaps)
  const [errors, setErrors] = useState<Partial<Record<MapSlotId, string>>>({})
  const [loadingSlots, setLoadingSlots] = useState<Partial<Record<MapSlotId, boolean>>>(
    {},
  )

  const loadMap = useCallback(async (slotId: MapSlotId, file: File) => {
    const validationError = validateImageFile(file)
    if (validationError) {
      setErrors((prev) => ({ ...prev, [slotId]: validationError }))
      return
    }

    setLoadingSlots((prev) => ({ ...prev, [slotId]: true }))
    setErrors((prev) => {
      const next = { ...prev }
      delete next[slotId]
      return next
    })

    try {
      const loaded = await decodeImageFile(file)
      setMaps((prev) => ({ ...prev, [slotId]: loaded }))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load image.'
      setErrors((prev) => ({ ...prev, [slotId]: message }))
    } finally {
      setLoadingSlots((prev) => {
        const next = { ...prev }
        delete next[slotId]
        return next
      })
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

  return { maps, errors, loadingSlots, loadMap, clearMap }
}
