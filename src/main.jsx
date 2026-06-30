import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterApp } from './router/RouterApp'
import { AuthProvider } from './context/AuthContext'
import { ArticleProvider } from './context/ArticleContext'
import './styles/main.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ArticleProvider>
        <RouterApp />
      </ArticleProvider>
    </AuthProvider>
  </StrictMode>,
)
