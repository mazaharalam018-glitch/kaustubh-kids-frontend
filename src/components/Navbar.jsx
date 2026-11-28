import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown, CreditCard, ArrowUpRight } from 'lucide-react'
import Brand from './Brand'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Activities', to: '/activities' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="navbar-wrap">
      <div className="container navbar">
        <Brand />
        <nav className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>{link.label}</NavLink>)}
          <div className="nav-dropdown">
            <button className="nav-drop-trigger" type="button">More <ChevronDown size={14} /></button>
            <div className="dropdown-menu">
              <Link to="/principal-message" onClick={() => setOpen(false)}>Principal’s Message</Link>
              <Link to="/admission" onClick={() => setOpen(false)}>Admission Enquiry</Link>
              <Link to="/donation" onClick={() => setOpen(false)}>Donation</Link>
            </div>
          </div>
        </nav>
        <div className="nav-actions">
          <Link className="btn btn-soft btn-small" to="/fees-payment"><CreditCard size={16} /> Pay Fees</Link>
          <Link className="btn btn-primary btn-small" to="/admission">Apply Now <ArrowUpRight size={15} /></Link>
        </div>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}
