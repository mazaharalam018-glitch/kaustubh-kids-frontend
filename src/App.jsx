import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import PrincipalMessage from './pages/PrincipalMessage'
import Academics from './pages/Academics'
import Facilities from './pages/Facilities'
import Activities from './pages/Activities'
import Gallery from './pages/Gallery'
import Admission from './pages/Admission'
import FeesPayment from './pages/FeesPayment'
import Donation from './pages/Donation'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/principal-message" element={<PrincipalMessage />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/fees-payment" element={<FeesPayment />} />
          <Route path="/donation" element={<Donation />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Privacy terms />} />
        </Route>
      </Routes>
    </>
  )
}
