import './styles/fonts.css';
import './styles/tokens.css';
import './styles/engine.css';
import './styles/site.css';
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

// Start downloading the motion engine now, in parallel with hydration. App's effect imports the
// same module, so it gets this in-flight request instead of starting a second, later one.
import('./motion/setup');

const el = document.getElementById('root');
if (!el) throw new Error('Could not find root element to mount to');

// The build prerenders the page into index.html (scripts/prerender.mjs), so the first paint is
// real HTML. Hydrate when that markup is there, render from scratch in dev.
if (el.firstElementChild) hydrateRoot(el, <App />);
else createRoot(el).render(<App />);
