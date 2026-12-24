import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.scss'
import App from './App.tsx'
import { Studio } from './motion/Studio'

document.documentElement.classList.add('js')

const root = createRoot(document.getElementById('root')!)
const params = new URLSearchParams(window.location.search)
if (!import.meta.env.DEV) params.delete('comparar')

if (params.has('original')) {
  root.render(<StrictMode><App /></StrictMode>)
} else {
  if (!params.has('motion') && !params.has('comparar')) params.set('motion', 'definitiva')
  root.render(<StrictMode><Studio params={params} /></StrictMode>)
}
