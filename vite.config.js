import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
// `vite build --mode preview` makes one self-contained file; a normal build is split for hosting.
export default defineConfig(({ mode }) => ({ plugins: [react(), mode === 'preview' && viteSingleFile()] }))
