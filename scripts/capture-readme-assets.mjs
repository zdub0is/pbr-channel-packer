/**
 * One-off script to capture README screenshot and GIF.
 * Usage: npm run preview (port 4173) then node scripts/capture-readme-assets.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const docsDir = join(root, 'docs')
const samplesDir = join(docsDir, 'samples')
const baseUrl = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4173'

mkdirSync(samplesDir, { recursive: true })

function dataUrlToBuffer(dataUrl) {
  const base64 = dataUrl.split(',')[1]
  return Buffer.from(base64, 'base64')
}

async function createSampleTextures(page) {
  return page.evaluate(() => {
    function makeMap(r, g, b, size = 256) {
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('No canvas context')

      for (let y = 0; y < size; y += 1) {
        for (let x = 0; x < size; x += 1) {
          const gradient = Math.floor((x / size) * 180 + (y / size) * 75)
          ctx.fillStyle = `rgb(${r ?? gradient}, ${g ?? gradient}, ${b ?? gradient})`
          ctx.fillRect(x, y, 1, 1)
        }
      }

      return canvas.toDataURL('image/png')
    }

    return {
      'base-color.png': makeMap(196, 112, 64),
      'normal.png': makeMap(128, 128, 255),
      'metallic.png': makeMap(220, 220, 220),
      'roughness.png': makeMap(90, 90, 90),
      'ao.png': makeMap(40, 40, 40),
    }
  })
}

async function main() {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

  const textures = await createSampleTextures(page)
  for (const [name, dataUrl] of Object.entries(textures)) {
    writeFileSync(join(samplesDir, name), dataUrlToBuffer(dataUrl))
  }

  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)

  const uploads = [
    { label: 'Base Color', file: 'base-color.png' },
    { label: 'Normal', file: 'normal.png' },
    { label: 'Metallic', file: 'metallic.png' },
    { label: 'Roughness', file: 'roughness.png' },
    { label: 'Ambient Occlusion', file: 'ao.png' },
  ]

  for (const upload of uploads) {
    const section = page
      .locator('section.rounded-xl')
      .filter({ has: page.getByRole('heading', { name: upload.label, level: 3 }) })
    const input = section.locator('input[type="file"]')
    await input.setInputFiles(join(samplesDir, upload.file))
    await page.waitForTimeout(300)
  }

  await page.waitForTimeout(2000)

  writeFileSync(
    join(docsDir, 'screenshot.png'),
    await page.screenshot({ fullPage: false }),
  )

  const previewPanel = page.locator('section').filter({ hasText: 'Live preview' }).last()
  const panelBox = await previewPanel.boundingBox()
  const canvas = page.locator('canvas').first()
  const box = await canvas.boundingBox()

  if (panelBox && box) {
    const framesDir = join(docsDir, 'frames')
    mkdirSync(framesDir, { recursive: true })
    const centerX = box.x + box.width / 2
    const centerY = box.y + box.height / 2

    for (let i = 0; i < 16; i += 1) {
      await page.mouse.move(centerX, centerY)
      await page.mouse.down()
      await page.mouse.move(
        centerX + 100 * Math.cos(i / 2.5),
        centerY + 50 * Math.sin(i / 2.5),
        { steps: 10 },
      )
      await page.mouse.up()
      await page.waitForTimeout(180)
      writeFileSync(
        join(framesDir, `frame-${String(i).padStart(2, '0')}.png`),
        await page.screenshot({
          clip: {
            x: panelBox.x,
            y: panelBox.y,
            width: panelBox.width,
            height: panelBox.height,
          },
        }),
      )
    }
  }

  await browser.close()
  console.log('Wrote docs/screenshot.png and docs/frames/*.png')
  console.log('Run: ffmpeg -y -framerate 8 -i docs/frames/frame-%02d.png -vf "scale=640:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" docs/preview.gif')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
