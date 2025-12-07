import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Global, css } from '@emotion/react';
import emotionReset from 'emotion-reset';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Global
      styles={css`
        ${emotionReset}
      `}
    />
    <App />
  </StrictMode>
);
