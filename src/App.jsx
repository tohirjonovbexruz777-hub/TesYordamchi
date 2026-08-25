import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Assistant from './pages/Assistant.jsx'
import Shortcuts from './pages/Shortcuts.jsx'
import About from './pages/About.jsx'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/yordamchi" element={<Assistant />} />
          <Route path="/yorliqlar" element={<Shortcuts />} />
          <Route path="/biz-haqimizda" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
