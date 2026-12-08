import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every asset path relative (img/…, assets/…), exactly like the
// original single-file page, so the build works from any folder or host.
export default defineConfig({
  base: './',
  plugins: [react()],
});
