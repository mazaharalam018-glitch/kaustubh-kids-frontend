import { ArrowUpRight, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function CTASection() {
  return <section className="cta-section"><div className="container cta-inner">
    <div><span className="eyebrow eyebrow-light">LET'S BEGIN A BRIGHT JOURNEY</span><h2>Every big dream starts with a little step.</h2><p>Come see how your child can learn, play and grow with us.</p></div>
    <div className="cta-actions"><Link to="/admission" className="btn btn-white">Enquire for admission <ArrowUpRight size={17} /></Link><Link to="/donation" className="cta-donate"><Heart size={16} /> Support our mission</Link></div>
    <span className="cta-spark">✳</span>
  </div></section>
}
