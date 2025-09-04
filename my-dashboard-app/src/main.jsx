import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import DataLoader from './dataLoader'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DataLoader/>
  </StrictMode>,
)
