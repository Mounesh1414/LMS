import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// Suppress React DevTools suggestion message in development
if (import.meta.env.DEV) {
  const originalWarn = console.warn
  const originalInfo = console.info
  
  console.info = function(...args) {
    // Suppress React DevTools message
    if (args[0]?.includes?.('React DevTools')) return
    originalInfo.apply(console, args)
  }
  
  console.warn = function(...args) {
    // Suppress other development warnings if needed
    if (args[0]?.includes?.('DevTools')) return
    originalWarn.apply(console, args)
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
