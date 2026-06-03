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

interface PreviewPanelProps {
  maps: TextureMapsState
  packResult: PackResult
  config: PackingConfig
}

export function PreviewPanel({ maps, packResult, config }: PreviewPanelProps) {
  const modelInputId = useId()
  const { target, modelError, selectSphere, loadGltfFile } = usePreviewTarget()
  const [environment, setEnvironment] = useState<EnvironmentPresetId>('city')

  const previewMaps = useMemo(
    () => resolvePreviewMaterialMaps(maps, packResult, config),
    [maps, packResult, config],
  )

  return (
    <section className="flex min-h-[420px] flex-col border-t border-neutral-800 xl:min-h-0 xl:w-[min(480px,42vw)] xl:shrink-0 xl:border-t-0 xl:border-l">
      <div className="space-y-4 border-b border-neutral-800 p-4">
        <div>
          <h2 className="text-base font-semibold text-neutral-100">Live preview</h2>
          <p className="mt-1 text-sm text-neutral-400">
            Maps and packing updates apply to the model immediately.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-neutral-500">Model</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={selectSphere}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                target.kind === 'sphere'
                  ? 'border-neutral-500 bg-neutral-800 text-neutral-100'
                  : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700'
              }`}
            >
              Sphere
            </button>
            <label
              htmlFor={modelInputId}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                target.kind === 'gltf'
                  ? 'border-neutral-500 bg-neutral-800 text-neutral-100'
                  : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700'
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
                if (file) loadGltfFile(file)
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
          <p className="text-xs font-medium text-neutral-500">Environment</p>
          <div className="flex flex-wrap gap-2">
            {ENVIRONMENT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setEnvironment(preset.id)}
                className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                  environment === preset.id
                    ? 'border-neutral-500 bg-neutral-800 text-neutral-100'
                    : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative min-h-[320px] flex-1 bg-neutral-900">
        <PreviewScene
          target={target}
          maps={previewMaps}
          environment={environment}
        />
      </div>
    </section>
  )
}
