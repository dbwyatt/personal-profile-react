import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/space-grotesk/wght.css';
import './site.css';
import App from './components/App/App';

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(
    <StrictMode>
      <App page={root.dataset.page} />
    </StrictMode>
  );
}
