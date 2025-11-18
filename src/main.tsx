import { createRoot } from 'react-dom/client'
import App from './App'
import './App.css'

// @ts-ignore - React type compatibility issue
createRoot(document.getElementById('root')!).render(<App />)