// src/main.jsx
// AVISO DE SUPRESSÃO: As linhas de importação e uso do <StrictMode> foram removidas.

import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // O <StrictMode> foi removido para evitar a dupla renderização em desenvolvimento.
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)