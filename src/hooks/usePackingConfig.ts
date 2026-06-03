import { useCallback, useState } from 'react'
import { getPresetConfig } from '../lib/presets'
import {
  createDefaultPackingConfig,
  type OutputChannelConfig,
  type OutputChannelId,
  type PackingConfig,
  type PackingPresetId,
} from '../types/packing'

export function usePackingConfig(initialPreset: PackingPresetId = 'unreal-orm') {
  const [presetId, setPresetId] = useState<PackingPresetId>(initialPreset)
  const [config, setConfig] = useState<PackingConfig>(() =>
    initialPreset === 'custom'
      ? createDefaultPackingConfig()
      : getPresetConfig(initialPreset),
  )

  const applyPreset = useCallback((nextPresetId: Exclude<PackingPresetId, 'custom'>) => {
    setPresetId(nextPresetId)
    setConfig(getPresetConfig(nextPresetId))
  }, [])

  const updateChannel = useCallback(
    (channelId: OutputChannelId, update: Partial<OutputChannelConfig>) => {
      setPresetId('custom')
      setConfig((prev) => ({
        ...prev,
        [channelId]: {
          ...prev[channelId],
          ...update,
          source: update.source ?? prev[channelId].source,
        },
      }))
    },
    [],
  )

  return { presetId, config, applyPreset, updateChannel }
}
