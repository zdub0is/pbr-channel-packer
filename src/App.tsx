import { useMemo } from 'react'
import { PackingWorkspace } from './components/PackingWorkspace'
import { PreviewPanel } from './components/PreviewPanel'
import { TextureWorkspace } from './components/TextureWorkspace'
import { usePackingConfig } from './hooks/usePackingConfig'
import { useTextureMaps } from './hooks/useTextureMaps'
import { packChannels } from './lib/packImage'

function App() {
  const { maps, errors, loadMap, clearMap } = useTextureMaps()
  const { presetId, config, applyPreset, updateChannel } = usePackingConfig()
  const packResult = useMemo(() => packChannels(maps, config), [maps, config])

  return (
    <div className="flex min-h-screen flex-col bg-neutral-950 text-neutral-100">
      <header className="shrink-0 border-b border-neutral-800 px-6 py-4">
        <h1 className="text-lg font-semibold tracking-tight">
          PBR Channel Packer
        </h1>
        <p className="mt-0.5 text-sm text-neutral-400">
          Upload maps, pack channels, and preview PBR on a live model
        </p>
      </header>
      <main className="flex min-h-0 flex-1 flex-col xl:flex-row">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <TextureWorkspace
            maps={maps}
            errors={errors}
            onLoad={loadMap}
            onClear={clearMap}
          />
          <PackingWorkspace
            presetId={presetId}
            config={config}
            packResult={packResult}
            applyPreset={applyPreset}
            updateChannel={updateChannel}
          />
        </div>
        <PreviewPanel maps={maps} packResult={packResult} config={config} />
      </main>
    </div>
  )
}

export default App
