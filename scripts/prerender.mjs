// Prerender the React app into dist/index.html so the first paint is real HTML (SEO, LCP, no-JS).
// Runs after `vite build`. The client then hydrates (index.tsx).
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';

const root = process.cwd();
const server = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] }, // no dependency scan: it races server.close()
});
try {
  const { default: App } = await server.ssrLoadModule('/App.tsx');
  const html = renderToString(React.createElement(App));
  const file = path.join(root, 'dist', 'index.html');
  const out = fs.readFileSync(file, 'utf8').replace('<div id="root"><!--app--></div>', `<div id="root">${html}</div>`);
  if (!out.includes('<h1')) throw new Error('prerender produced no <h1>');
  fs.writeFileSync(file, out);
  console.log(`prerendered ${file} (${(out.length / 1024).toFixed(1)} KB)`);
} finally {
  await server.close();
}
