import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Hero from './Components/Hero.tsx'
import Primera from './Components/Primera.tsx'
import Cuando from './Components/Cuando.tsx'
import Donde from './Components/Donde.tsx'
import Segunda from './Components/Segunda.tsx'
import Codigo from './Components/Codigo.tsx'
import Regalos from './Components/Regalos.tsx'
import Confirmacion from './Components/Confirmacion.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Hero/>
    <Primera/>
    <Cuando/>
    <Donde/>
    <Segunda/>
    <Codigo/>
    <Regalos/>
    <Confirmacion/>
  </StrictMode>,
)
