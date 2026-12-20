import { defineConfig, loadEnv } from 'vite';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { leads, STATUSES } = require('./src/data/leads.js');
const { version } = require('./package.json');
const root = fileURLToPath(new URL('./public/', import.meta.url));
const project = fileURLToPath(new URL('./', import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, project, 'VITE_');
  const snapshot = {
    config: {
      appName: env.VITE_APP_NAME || 'LeadBoard — Static Deployment Demo',
      version,
      statuses: STATUSES,
    },
    leads,
  };

  return {
    root,
    envDir: project,
    publicDir: false,
    base: './',
    server: { host: '127.0.0.1' },
    preview: { host: '127.0.0.1' },
    build: {
      outDir: fileURLToPath(new URL('./dist/', import.meta.url)),
      emptyOutDir: true,
    },
    plugins: [{
      name: 'leadboard-demo-fixture',
      transformIndexHtml() {
        return [{
          tag: 'script',
          attrs: { type: 'application/json', id: 'leadboard-static-data' },
          children: JSON.stringify(snapshot).replace(/</g, '\\u003c'),
          injectTo: 'head',
        }];
      },
    }],
  };
});
