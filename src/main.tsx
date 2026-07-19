import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { GeepyProvider } from './context/GeepyContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GeepyProvider>
      <App />
    </GeepyProvider>
  </StrictMode>,
);

