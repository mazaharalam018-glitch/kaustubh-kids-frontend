import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { school } from '../data/siteData'
import Brand from './Brand'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Brand />
          <p>A happy, caring place where little minds explore, friendships bloom and bright futures begin.</p>
          <div className="footer-social"><span>f</span><span>◎</span><span>▶</span></div>
        </div>
        <div><h4>Explore</h4><Link to="/about">About our school</Link><Link to="/academics">Academics</Link><Link to="/facilities">Facilities</Link><Link to="/gallery">Photo gallery</Link></div>
        <div><h4>Quick links</h4><Link to="/admission">Admission enquiry</Link><Link to="/fees-payment">Pay school fees</Link><Link to="/donation">Support our school</Link><Link to="/activities">Events & activities</Link></div>
        <div className="footer-contact"><h4>Get in touch</h4><span><MapPin size={16} /> {school.location}</span><a href="tel:+918726007232"><Phone size={16} /> {school.phone}</a><a href="mailto:info@kaustubhkids.com"><Mail size={16} /> {school.email}</a><Link className="footer-visit" to="/contact">Plan a school visit <ArrowUpRight size={15} /></Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Kaustubh Kids Pre School. All rights reserved.</span><div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div></div>
    </footer>
  )
}
