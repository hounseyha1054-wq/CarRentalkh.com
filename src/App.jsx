import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './page/Home.jsx'
import Vehicles from './page/Vehicles.jsx'
import About from './page/Aboutus.jsx'
import Contact from './page/Contactus.jsx'
import Details from './page/Details.jsx'

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/details" element={<Details />} />
      </Routes>
    </div>
  )
}

export default App