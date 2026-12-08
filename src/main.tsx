import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/react';
import { CLERK_PUBLISHABLE_KEY } from './services/clerk';
import { initPWAAutoUpdate } from './services/pwa';
import { initNativeShell } from './services/native';
import './index.css';
import App from './App';

// Initialize native Android/iOS shell (StatusBar, Keyboard, SplashScreen)
void initNativeShell();

// Start automatic PWA updates (Web only — skipped automatically on native)
initPWAAutoUpdate();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  </StrictMode>
);
