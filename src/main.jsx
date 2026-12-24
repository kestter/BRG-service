import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import '@fontsource-variable/montserrat';
import '@fontsource-variable/noto-sans-georgian';
import './styles/tokens.css';
import './styles/base.css';
import { router } from './router';
import { initAnalytics } from './config/analytics';

initAnalytics();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
