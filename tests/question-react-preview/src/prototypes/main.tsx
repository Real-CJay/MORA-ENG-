import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PrototypeApp } from './PrototypeApp';

// Reset minimal document defaults so each variant controls its own full-viewport canvas cleanly.
document.documentElement.style.margin = '0';
document.body.style.margin = '0';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrototypeApp />
  </StrictMode>
);
