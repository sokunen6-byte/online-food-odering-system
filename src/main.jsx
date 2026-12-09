import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/menu.css'
import './styles/cart.css'
import App from './App.jsx'

// Mount the root React application into the #root DOM container with global stylesheets loaded.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
