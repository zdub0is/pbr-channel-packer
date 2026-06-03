import { useCallback, useEffect, useState } from 'react'
import type { PreviewTarget } from '../types/preview'

export function usePreviewTarget() {
  const [target, setTarget] = useState<PreviewTarget>({ kind: 'sphere' })
  const [modelError, setModelError] = useState<string | null>(null)

  const selectSphere = useCallback(() => {
    setModelError(null)
    setTarget({ kind: 'sphere' })
  }, [])

  const loadGltfFile = useCallback((file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase()
    if (extension !== 'glb' && extension !== 'gltf') {
      setModelError('Use a .glb or .gltf file.')
      return
    }

    setModelError(null)
    const url = URL.createObjectURL(file)
    setTarget({ kind: 'gltf', url, fileName: file.name })
  }, [])

  useEffect(() => {
    if (target.kind !== 'gltf') return

    const url = target.url
    return () => {
      URL.revokeObjectURL(url)
    }
  }, [target])

  return { target, modelError, selectSphere, loadGltfFile }
}
