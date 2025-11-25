
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Banner from './Banner'
import Footer from './Footer'
import Navbar from './Navbar'
import About from './About'
import Service from './Service'
import Contact from './Contact'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Banner />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
