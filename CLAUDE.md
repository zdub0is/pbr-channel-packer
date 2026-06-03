# PBR Channel Packer

**Read this file first** at the start of every session working in this repo.

## Purpose

Browser-based tool to upload PBR texture maps, inspect individual channels, pack channels into engine-ready textures (with inversion), export PNGs, and preview materials on a 3D model under realistic lighting. No backend — all processing runs client-side.

## Stack

- **Build:** Vite + React + TypeScript (strict mode)
- **Styling:** Tailwind CSS (Vite plugin, `@import "tailwindcss"` in `src/index.css`)
- **3D:** three.js, @react-three/fiber, @react-three/drei
- **Deploy:** Vercel (static SPA)

## Conventions

- TypeScript **strict** mode; functional components and hooks only
- **Tailwind** for all UI styling; dark theme (near-black `neutral-950` background, light text)
- Keep 3D scene logic in dedicated components under `src/components/`
- Prefer small, focused modules over large files
- No backend; use browser APIs (Canvas, File API) for image work in later milestones

## Roadmap

| Milestone | Scope |
|-----------|--------|
| **M0** ✓ | Scaffold, dark app shell, minimal R3F preview sphere, Vercel deploy |
| **M1** ✓ | Texture upload + per-channel display |
| **M2** ✓ | Channel packing/inversion + PNG export |
| **M3** ✓ | Live PBR preview on the model |
| **M4** ✓ | Engine presets + portfolio README |

## Local development

```bash
npm install
npm run dev
```

Build: `npm run build` · Preview production: `npm run preview`
