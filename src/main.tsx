import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Zilla Slab: the headings, the wordmark and the big figures — a sturdy, sporting slab, like the
// lettering on a scorecard; its italic is the emphasis. Public Sans (variable weight): reading text,
// buttons and labels. Azeret Mono (variable weight): every measured figure — lengths, fees, times,
// yardages in the drawings, section numbers.
import '@fontsource/zilla-slab/600.css';
import '@fontsource/zilla-slab/700.css';
import '@fontsource/zilla-slab/500-italic.css';
import '@fontsource-variable/public-sans/wght.css';
import '@fontsource-variable/azeret-mono/wght.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import './styles/booking.css';
import { App } from './App';
import { engine } from './lib/engine';
import type { DemoEngine } from './demo/engine';

if (__BOOKING_DEMO__) void import('./demo/engine/DemoBar').then((m) => m.mountDemoBar(engine as DemoEngine, 'site'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
