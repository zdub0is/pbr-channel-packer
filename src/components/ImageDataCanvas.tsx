import { useEffect, useRef } from 'react'

interface ImageDataCanvasProps {
  imageData: ImageData
  className?: string
  label: string
}

export function ImageDataCanvas({
  imageData,
  className,
  label,
}: ImageDataCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    canvas.width = imageData.width
    canvas.height = imageData.height
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.putImageData(imageData, 0, 0)
  }, [imageData])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      className={className}
    />
  )
}
