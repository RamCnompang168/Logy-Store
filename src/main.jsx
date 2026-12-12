import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'
import { AppProvider } from './context/AppContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            iconTheme: { primary: 'var(--paper)', secondary: 'var(--ink)' },
            style: {
              borderRadius: '16px',
              padding: '14px 18px',
              background: 'var(--ink)',
              color: 'var(--paper)',
            },
          }}
        />
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
)
