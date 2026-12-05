import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import electron from 'vite-plugin-electron/simple'
export default defineConfig({plugins:[react(),electron({main:{entry:'src/electron/main.ts'},preload:{input:resolve(__dirname,'src/electron/preload.ts')}})],resolve:{alias:{'@':resolve(__dirname,'src/renderer')}}})
