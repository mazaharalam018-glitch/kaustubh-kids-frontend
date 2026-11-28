import { Mail, MapPin, Phone } from 'lucide-react'
import { school } from '../data/siteData'

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <span><MapPin size={14} /> {school.location}</span>
        <a href="tel:+918726007232"><Phone size={14} /> {school.phone}</a>
        <a href="mailto:info@kaustubhkids.com"><Mail size={14} /> {school.email}</a>
        <span className="topbar-note">A happy place to learn, play & grow</span>
      </div>
    </div>
  )
}
