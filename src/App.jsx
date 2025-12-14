import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import InputPage from './pages/InputPage'
import ResultsPage from './pages/ResultsPage'
import FixPage from './pages/FixPage'
import AuthPage from './pages/AuthPage'
import HubPage from './pages/HubPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/input" element={<InputPage />} />
      <Route path="/results" element={<ResultsPage />} />
      <Route path="/fix" element={<FixPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/home" element={<HubPage />} />
    </Routes>
  )
}

export default App
