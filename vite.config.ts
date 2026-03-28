import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],

    server: {
      host: true, // cleaner than '0.0.0.0'
      port: 3000,
    },

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './'),
      },
    },

    define: {
      __API_KEY__: JSON.stringify(env.GEMINI_API_KEY),
    },
  };
});