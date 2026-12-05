# Rudra 5 Inspection Lab

Desktop starter built with Vite, React, TypeScript, Electron, Three.js, and React Three Fiber.

## Start

1. Install Node.js LTS.
2. Run `npm install`.
3. Run `npm run dev` to start Vite and Electron.
4. Run `npm run build` to type-check, build, and package.

## 3D model

Place the current generic drone model at `public/models/drone.glb`. The viewer loads and centers the GLB automatically. For component selection, give model nodes clear names such as `Motor_FL`, `Propeller_FL`, `Battery_Main`, `Camera`, `Frame`, and `Antenna`, then map those names to `modelNames` in `src/renderer/data/droneParts.ts`.

When the Rudra 5 model is ready, replace `drone.glb` with that model and update the component name mappings and descriptions to match its actual parts. A component-separated GLB makes part selection work best.

Starter component descriptions are educational copy, not approved maintenance instructions or product specifications.

## Git

Initialize Git manually with `git init` when ready.
