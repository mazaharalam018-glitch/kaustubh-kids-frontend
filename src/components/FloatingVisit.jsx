import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function FloatingVisit() {
  return <Link to="/admission" className="floating-visit"><MessageCircle size={18} /><span>Enquire Now</span></Link>
}
