import { PackingWorkspace } from './components/PackingWorkspace'
import { TextureWorkspace } from './components/TextureWorkspace'
import { useTextureMaps } from './hooks/useTextureMaps'

function App() {
  const { maps, errors, loadMap, clearMap } = useTextureMaps()

  return (
    <div className="flex min-h-screen flex-col bg-neutral-950 text-neutral-100">
      <header className="shrink-0 border-b border-neutral-800 px-6 py-4">
        <h1 className="text-lg font-semibold tracking-tight">
          PBR Channel Packer
        </h1>
        <p className="mt-0.5 text-sm text-neutral-400">
          Upload maps, pack channels with presets, and export PNG
        </p>
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto">
        <TextureWorkspace
          maps={maps}
          errors={errors}
          onLoad={loadMap}
          onClear={clearMap}
        />
        <PackingWorkspace maps={maps} />
      </main>
    </div>
  )
}

export default App
