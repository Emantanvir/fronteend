import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/globals.css";
import App from './App.tsx'
import { ToastProvider } from "./components/Toast/ToastContext";
import { AuthProvider } from "./context/AuthContext";


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
     <AuthProvider>
      <App />
    </AuthProvider>
    </ToastProvider>
  </StrictMode>,
)
