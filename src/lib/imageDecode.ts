import type { LoadedTextureMap } from '../types/textures'

export const ACCEPTED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
] as const

export const ACCEPTED_IMAGE_EXTENSIONS = [
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
] as const

export const MAX_IMAGE_FILE_SIZE = 32 * 1024 * 1024

export type AcceptedImageType = (typeof ACCEPTED_IMAGE_TYPES)[number]

export function isAcceptedImageType(type: string): type is AcceptedImageType {
  return (ACCEPTED_IMAGE_TYPES as readonly string[]).includes(type)
}

function getFileExtension(fileName: string): string {
  const index = fileName.lastIndexOf('.')
  if (index === -1) return ''
  return fileName.slice(index).toLowerCase()
}

export function validateImageFile(file: File): string | null {
  if (file.size === 0) {
    return 'The file is empty.'
  }

  if (file.size > MAX_IMAGE_FILE_SIZE) {
    return 'Image must be under 32 MB.'
  }

  const extension = getFileExtension(file.name)
  const hasValidExtension = (ACCEPTED_IMAGE_EXTENSIONS as readonly string[]).includes(
    extension,
  )
  const hasValidMime = file.type ? isAcceptedImageType(file.type) : false

  if (!hasValidMime && !hasValidExtension) {
    return 'Unsupported format. Use PNG, JPG, or WebP.'
  }

  return null
}

export async function decodeImageFile(file: File): Promise<LoadedTextureMap> {
  const validationError = validateImageFile(file)
  if (validationError) {
    throw new Error(validationError)
  }

  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('Could not decode image. The file may be corrupt or unsupported.')
  }

  try {
    if (bitmap.width === 0 || bitmap.height === 0) {
      throw new Error('Image has invalid dimensions.')
    }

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
