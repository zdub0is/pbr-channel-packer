import { useMemo } from 'react'
import { EnginePresetBar } from './components/EnginePresetBar'
import { PackingWorkspace } from './components/PackingWorkspace'
import { PreviewPanel } from './components/PreviewPanel'
import { TextureWorkspace } from './components/TextureWorkspace'
import { usePackingConfig } from './hooks/usePackingConfig'
import { useTextureMaps } from './hooks/useTextureMaps'
import { packChannels } from './lib/packImage'

function App() {
  const { maps, errors, loadingSlots, loadMap, clearMap } = useTextureMaps()
  const { presetId, config, applyPreset, updateChannel } = usePackingConfig()
  const packResult = useMemo(() => packChannels(maps, config), [maps, config])

  return (
    <div className="flex min-h-screen flex-col bg-neutral-950 text-neutral-100">
      <header className="shrink-0 border-b border-neutral-800 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
              PBR Channel Packer
            </h1>
            <p className="mt-0.5 text-sm text-neutral-400">
              Pack texture channels for Unreal, Unity, or glTF — preview in the browser.
            </p>
          </div>
          <a
            href="https://pbr-channel-packer.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-neutral-500 transition-colors hover:text-neutral-300"
          >
            Live demo ↗
          </a>
        </div>
      </header>

      <EnginePresetBar presetId={presetId} onSelect={applyPreset} />

      <main className="mx-auto flex w-full max-w-7xl min-h-0 flex-1 flex-col xl:flex-row">
        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto">
          <TextureWorkspace
            maps={maps}
            errors={errors}
            loadingSlots={loadingSlots}
            onLoad={loadMap}
            onClear={clearMap}
          />
          <PackingWorkspace
            presetId={presetId}
            config={config}
            packResult={packResult}
            updateChannel={updateChannel}
          />
        </div>
        <PreviewPanel maps={maps} packResult={packResult} config={config} />
      </main>
    </div>
  )
}

export default App
