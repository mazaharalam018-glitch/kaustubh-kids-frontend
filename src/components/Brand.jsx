import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Kaustubh Kids home">
      <span className="brand-mark"><Sparkles size={27} strokeWidth={2.3} /></span>
      <span className="brand-copy">
        <strong>KAUSTUBH <em>KIDS</em></strong>
        <small>PRE SCHOOL & DAYCARE · KANPUR NAGAR</small>
      </span>
    </Link>
  )
}
