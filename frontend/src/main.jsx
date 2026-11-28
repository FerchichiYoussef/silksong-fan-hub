import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { JournalProvider } from './context/JournalContext.jsx';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <JournalProvider>
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </JournalProvider>
    </BrowserRouter>
  </StrictMode>,
);
