import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'apk-headers',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url?.endsWith('.apk')) {
            res.setHeader('Content-Type', 'application/vnd.android.package-archive');
            // Provide a hint to the browser to download the file instead of opening it
            res.setHeader('Content-Disposition', 'attachment');
          }
          next();
        });
      }
    }
  ],
})
