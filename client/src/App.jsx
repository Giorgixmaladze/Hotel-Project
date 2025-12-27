import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import Contact from './pages/Contact/Contact.jsx'
import Rooms from './pages/Rooms/Rooms.jsx'
import Gallery from './pages/Gallery/Gallery.jsx'
import Booking from './pages/Booking/Booking.jsx'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/contact' element={<Contact />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path='/gallery' element={<Gallery />} />
      <Route path="/booking" element={<Booking />} />
    </Routes>
  )
}

export default App
