import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: '#fffdf8',
          color: '#1c1917',
          border: '2px solid #1c1917',
          boxShadow: '3px 3px 0px #1c1917',
          fontWeight: '600',
          fontSize: '0.875rem',
        },
        success: {
          iconTheme: {
            primary: '#15803d',
            secondary: '#fffdf8',
          },
        },
        error: {
          iconTheme: {
            primary: '#b91c1c',
            secondary: '#fffdf8',
          },
        },
      }}
    />
  </React.StrictMode>
)