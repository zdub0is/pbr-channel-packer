import { PreviewScene } from './components/PreviewScene'

function App() {
  return (
    <div className="flex h-full min-h-screen flex-col bg-neutral-950 text-neutral-100">
      <header className="shrink-0 border-b border-neutral-800 px-6 py-4">
        <h1 className="text-lg font-semibold tracking-tight">
          PBR Channel Packer
        </h1>
        <p className="mt-0.5 text-sm text-neutral-400">
          Browser-based texture channel packer and previewer
        </p>
      </header>
      <main className="relative min-h-0 flex-1">
        <PreviewScene />
      </main>
    </div>
  )
}

export default App
