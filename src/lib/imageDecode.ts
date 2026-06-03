import type { LoadedTextureMap } from '../types/textures'

export const ACCEPTED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
] as const

export type AcceptedImageType = (typeof ACCEPTED_IMAGE_TYPES)[number]

export function isAcceptedImageType(type: string): type is AcceptedImageType {
  return (ACCEPTED_IMAGE_TYPES as readonly string[]).includes(type)
}

export async function decodeImageFile(file: File): Promise<LoadedTextureMap> {
  if (!isAcceptedImageType(file.type)) {
    throw new Error('Use PNG, JPG, or WebP.')
  }

  const bitmap = await createImageBitmap(file)
  try {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      throw new Error('Could not create canvas context.')
    }
    ctx.drawImage(bitmap, 0, 0)
    const imageData = ctx.getImageData(0, 0, bitmap.width, bitmap.height)
    return {
      fileName: file.name,
      width: bitmap.width,
      height: bitmap.height,
      imageData,
    }
  } finally {
    bitmap.close()
  }
}
