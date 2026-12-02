import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`   -> dist/ for hosting (Netlify, Vercel, any static host)
// `npm run preview:single` -> one self-contained HTML file in dist-single/, used for the shareable preview
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'single' ? [viteSingleFile()] : [],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    copyPublicDir: mode !== 'single',
    target: 'es2020'
  }
}));
