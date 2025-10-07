import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { register } from './utils/serviceWorker'

// Version information for cache busting
const APP_VERSION = (import.meta as any).env?.VITE_APP_VERSION || '1.0.0';

// Store version in global for service worker
if (typeof window !== 'undefined') {
  (window as any).__APP_VERSION__ = APP_VERSION;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Register service worker for cache busting
register({
  onSuccess: () => {
    console.log('Service worker registered successfully')
  },
  onUpdate: () => {
    console.log('New content available, please refresh')
    // You can show a notification to the user here
  }
})
