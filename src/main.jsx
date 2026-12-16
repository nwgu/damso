import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import ChildSafety from './pages/ChildSafety.jsx'
import { HaneulbadaTerms, HaneulbadaOdds, HaneulbadaDelete } from './pages/Haneulbada.jsx'
import { GisadoDelete } from './pages/Gisado.jsx'
import { PokopiOdds } from './pages/Pokopi.jsx'
import { HaneulknightsDelete, HaneulknightsOdds, HaneulknightsTerms, HaneulknightsPromises } from './pages/Haneulknights.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/child-safety" element={<ChildSafety />} />
        <Route path="/haneulbada/terms" element={<HaneulbadaTerms />} />
        <Route path="/haneulbada/odds" element={<HaneulbadaOdds />} />
        <Route path="/haneulbada/delete" element={<HaneulbadaDelete />} />
        <Route path="/gisado/delete" element={<GisadoDelete />} />
        <Route path="/haneulknights/delete" element={<HaneulknightsDelete />} />
        <Route path="/haneulknights/odds" element={<HaneulknightsOdds />} />
        <Route path="/haneulknights/terms" element={<HaneulknightsTerms />} />
        <Route path="/haneulknights/promises" element={<HaneulknightsPromises />} />
        <Route path="/pokopi/odds" element={<PokopiOdds />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)