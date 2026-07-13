import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Router, Routes, Route } from 'react-router'
import Home from './pages/Home'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App