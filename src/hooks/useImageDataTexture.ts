import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

interface UseImageDataTextureOptions {
  colorSpace?: 'srgb' | 'linear'
}

export function useImageDataTexture(
  imageData: ImageData | null,
  options: UseImageDataTextureOptions = {},
): THREE.CanvasTexture | null {
  const { colorSpace = 'linear' } = options

  const texture = useMemo(() => {
    if (!imageData) return null

    const canvas = document.createElement('canvas')
    canvas.width = imageData.width
    canvas.height = imageData.height
    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    ctx.putImageData(imageData, 0, 0)
    const nextTexture = new THREE.CanvasTexture(canvas)
    nextTexture.colorSpace =
      colorSpace === 'srgb'
        ? THREE.SRGBColorSpace
        : THREE.LinearSRGBColorSpace
    nextTexture.wrapS = THREE.RepeatWrapping
    nextTexture.wrapT = THREE.RepeatWrapping
    return nextTexture
  }, [imageData, colorSpace])

  useEffect(() => {
    if (!texture || !imageData) return

    const canvas = texture.image as HTMLCanvasElement
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    if (canvas.width !== imageData.width || canvas.height !== imageData.height) {
      canvas.width = imageData.width
      canvas.height = imageData.height
    }

    ctx.putImageData(imageData, 0, 0)
    texture.needsUpdate = true
  }, [texture, imageData])

  useEffect(() => {
    return () => {
      texture?.dispose()
    }
  }, [texture])

  return texture
}
