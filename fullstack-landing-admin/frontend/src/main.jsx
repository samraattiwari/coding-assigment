import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Landing from './pages/Landing'
import Admin from './pages/Admin'
import './styles.css'

function App(){
  return <BrowserRouter>
    <header className="site-header">
      <Link to="/" className="logo">ProjectSite</Link>
      <Link to="/admin" className="admin-link">Admin</Link>
    </header>
    <Routes>
      <Route path="/" element={<Landing/>} />
      <Route path="/admin" element={<Admin/>} />
    </Routes>
  </BrowserRouter>
}

createRoot(document.getElementById('root')).render(<App />)
