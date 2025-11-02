// Fix: Replaced placeholder content with a valid Vite configuration.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Make environment variables available to the client
  define: {
    'process.env': process.env,
  },
});
