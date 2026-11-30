import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

function novenixApkDownloadPlugin(): Plugin {
  const apkCandidates = [
    path.resolve(process.cwd(), 'app/build/outputs/apk/debug/app-debug.apk'),
    path.resolve(process.cwd(), '.build-outputs/app-debug.apk'),
  ];

  const handler = (
    req: { url?: string },
    res: {
      statusCode: number;
      setHeader: (name: string, value: string | number) => void;
      end: (body?: string) => void;
    },
    next: () => void,
  ) => {
    if (req.url !== '/downloads/novenix-pc-app.apk') {
      next();
      return;
    }
    const apkPath = apkCandidates.find((p) => fs.existsSync(p));
    if (!apkPath) {
      res.statusCode = 404;
      res.end('APK not built yet.');
      return;
    }
    const stat = fs.statSync(apkPath);
    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    res.setHeader('Content-Length', stat.size);
    res.setHeader('Content-Disposition', 'attachment; filename="novenix-pc-app.apk"');
    fs.createReadStream(apkPath).pipe(res as unknown as NodeJS.WritableStream);
  };

  return {
    name: 'novenix-apk-download',
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    novenixApkDownloadPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png', 'pwa-192x192.png', 'pwa-512x512.png'],
      manifest: {
        id: '/',
        name: 'Novenix — Electronic R&D Engineering Portal',
        short_name: 'Novenix',
        description:
          'Official PC companion and electronic R&D engineering portal for Novenix Technology Group (novenix.tech).',
        theme_color: '#070D19',
        background_color: '#070D19',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,ttf,woff,woff2}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
      devOptions: {
        enabled: true,
        type: 'module',
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
});
