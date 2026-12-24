import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { pathToFileURL } from 'url';

// Local-only dev middleware that runs the exact same Vercel serverless handlers (/api/*)
function localApiPlugin() {
  const routes = {
    '/api/rates': './api/rates.js',
    '/api/admin/setup': './api/admin/setup.js',
    '/api/admin/login': './api/admin/login.js',
    '/api/admin/logout': './api/admin/logout.js',
    '/api/admin/me': './api/admin/me.js',
    '/api/admin/rates': './api/admin/rates.js',
  };

  return {
    name: 'local-vercel-api',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      for (const [k, v] of Object.entries(env)) {
        if (!process.env[k]) process.env[k] = v;
      }

      server.middlewares.use(async (req, res, next) => {
        const rawUrl = req.url || '';
        const parsed = new URL(rawUrl, 'http://127.0.0.1:5173');
        const handlerFile = routes[parsed.pathname];
        if (!handlerFile) return next();

        req.query = Object.fromEntries(parsed.searchParams.entries());

        // Minimal Vercel-compatible res.status() / res.json() helpers
        res.status = (code) => {
          res.statusCode = code;
          return res;
        };
        res.json = (data) => {
          if (!res.headersSent) {
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
          }
          res.end(JSON.stringify(data));
          return res;
        };

        try {
          const absPath = path.resolve(process.cwd(), handlerFile);
          const mod = await import(`${pathToFileURL(absPath).href}?t=${Date.now()}`);
          await mod.default(req, res);
        } catch (err) {
          console.error('[local-vercel-api] Error:', err);
          if (!res.headersSent) {
            res.status(500).json({ error: 'Local API handler error.' });
          }
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApiPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
