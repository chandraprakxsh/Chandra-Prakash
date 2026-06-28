import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import Home from './pages/Home'
import Work from './pages/Work'
import About from './pages/About'
import Contact from './pages/Contact'
import PsyduckEaster from './components/PsyduckEaster'

function PsyduckEasterPage() {
  const navigate = useNavigate()
  return <PsyduckEaster onClose={() => navigate('/')} />
}

export default function App() {
  const location = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const isKonga = location.pathname === '/konga'

  return (
    <>
      <CustomCursor />
      {!isKonga && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/konga" element={<PsyduckEasterPage />} />
        </Routes>
      </AnimatePresence>
      {!isKonga && <Footer />}
    </>
  )
}
