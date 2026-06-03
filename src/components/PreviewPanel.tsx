import { useId, useMemo, useState } from 'react'
import type { PackResult } from '../lib/packImage'
import { resolvePreviewMaterialMaps } from '../lib/previewMaps'
import type { PackingConfig } from '../types/packing'
import {
  ENVIRONMENT_PRESETS,
  type EnvironmentPresetId,
} from '../types/preview'
import type { TextureMapsState } from '../types/textures'
import { usePreviewTarget } from '../hooks/usePreviewTarget'
import { PreviewScene } from './PreviewScene'
import { ChipButton, EmptyState, SectionHeader } from './ui/Shared'

interface PreviewPanelProps {
  maps: TextureMapsState
  packResult: PackResult
  config: PackingConfig
}

function hasAnyPreviewInput(maps: TextureMapsState, packResult: PackResult): boolean {
  return (
    Object.values(maps).some((map) => map !== null) ||
    packResult.ok
  )
}

export function PreviewPanel({ maps, packResult, config }: PreviewPanelProps) {
  const modelInputId = useId()
  const { target, modelError, selectSphere, loadGltfFile } = usePreviewTarget()
  const [environment, setEnvironment] = useState<EnvironmentPresetId>('city')
  const [modelLoading, setModelLoading] = useState(false)

  const previewMaps = useMemo(
    () => resolvePreviewMaterialMaps(maps, packResult, config),
    [maps, packResult, config],
  )

  const showPreviewHint = !hasAnyPreviewInput(maps, packResult)

  return (
    <section className="flex min-h-[440px] flex-col border-t border-neutral-800 xl:sticky xl:top-0 xl:h-screen xl:min-h-0 xl:w-[min(440px,40vw)] xl:shrink-0 xl:border-t-0 xl:border-l">
      <div className="space-y-4 border-b border-neutral-800 p-4">
        <SectionHeader
          title="Live preview"
          description="Material updates instantly as you upload or repack."
        />

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            Model
          </p>
          <div className="flex flex-wrap gap-2">
            <ChipButton active={target.kind === 'sphere'} onClick={selectSphere}>
              Sphere
            </ChipButton>
            <label
              htmlFor={modelInputId}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                target.kind === 'gltf'
                  ? 'border-neutral-500 bg-neutral-800 text-neutral-100'
                  : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700 hover:text-neutral-100'
              }`}
            >
              {target.kind === 'gltf' ? target.fileName : 'Upload GLB/GLTF'}
            </label>
            <input
              id={modelInputId}
              type="file"
              accept=".glb,.gltf,model/gltf-binary,model/gltf+json"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) {
                  setModelLoading(true)
                  loadGltfFile(file)
                  window.setTimeout(() => setModelLoading(false), 500)
                }
                event.target.value = ''
              }}
            />
          </div>
          {modelError && (
            <p className="text-xs text-red-400" role="alert">
              {modelError}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            Environment
          </p>
          <div className="flex flex-wrap gap-2">
            {ENVIRONMENT_PRESETS.map((preset) => (
              <ChipButton
                key={preset.id}
                active={environment === preset.id}
                onClick={() => setEnvironment(preset.id)}
              >
                {preset.label}
              </ChipButton>
            ))}
          </div>
        </div>
      </div>

      <div className="relative min-h-[280px] flex-1 bg-neutral-900">
        {showPreviewHint && (
          <div className="pointer-events-none absolute inset-x-4 top-4 z-10">
            <EmptyState
              title="Default material"
              description="Upload maps or pack channels to see PBR changes on the model."
            />
          </div>
        )}
        {modelLoading && target.kind === 'gltf' && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-neutral-950/60 backdrop-blur-sm">
            <p className="text-sm text-neutral-300">Loading model…</p>
          </div>
        )}
        <PreviewScene
          target={target}
          maps={previewMaps}
          environment={environment}
        />
      </div>
    </section>
  )
}
