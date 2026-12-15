import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const STATIC_DIRS = [
  'about',
  'contact',
  'services',
  'blog',
  'cart',
  'checkout',
  'payment',
  'privacy-policy',
  'terms',
  'assets',
];

const STATIC_FILES = ['404.html', '.htaccess', 'robots.txt', 'sitemap.xml'];

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

export default defineConfig(() => {
  return {
    appType: 'mpa',
    plugins: [
      {
        name: 'serve-and-copy-static-site',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const rawUrl = (req.url || '/').split('?')[0].split('#')[0];
            let decoded: string;
            try {
              decoded = decodeURIComponent(rawUrl);
            } catch {
              return next();
            }

            if (decoded.startsWith('/@') || decoded.startsWith('/node_modules')) {
              return next();
            }

            const rootDir = process.cwd();
            const safePath = path.normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, '');
            let target = path.join(rootDir, safePath);

            if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
              const indexFile = path.join(target, 'index.html');
              if (fs.existsSync(indexFile)) {
                target = indexFile;
              } else {
                return next();
              }
            }

            if (fs.existsSync(target) && fs.statSync(target).isFile()) {
              const ext = path.extname(target).toLowerCase();
              const mime = MIME_TYPES[ext];
              if (mime) {
                res.statusCode = 200;
                res.setHeader('Content-Type', mime);
                fs.createReadStream(target).pipe(res);
                return;
              }
            }

            next();
          });
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = process.cwd();
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) {
            fs.mkdirSync(distDir, {recursive: true});
          }

          // Copy pure root index.html untouched so static relative links work verbatim
          const rootIndex = path.join(rootDir, 'index.html');
          if (fs.existsSync(rootIndex)) {
            fs.copyFileSync(rootIndex, path.join(distDir, 'index.html'));
          }

          for (const dir of STATIC_DIRS) {
            const src = path.join(rootDir, dir);
            const dest = path.join(distDir, dir);
            if (fs.existsSync(src)) {
              fs.cpSync(src, dest, {recursive: true, force: true});
            }
          }

          for (const file of STATIC_FILES) {
            const src = path.join(rootDir, file);
            const dest = path.join(distDir, file);
            if (fs.existsSync(src)) {
              fs.copyFileSync(src, dest);
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
