import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, ShieldCheck, Shapes, HeartPulse, Clock3, Bus, Camera, Sparkles } from 'lucide-react'
import CTASection from '../components/CTASection'
import SectionHeading from '../components/SectionHeading'

const facilities = [
  { title: 'Bright learning spaces', tag: 'LEARN', text: 'Welcoming classrooms arranged for stories, discovery, early literacy and hands-on learning.', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=88', icon: BookOpen, tone: 'peach' },
  { title: 'A safe, cared-for campus', tag: 'CARE', text: 'Thoughtful routines, visitor awareness and attentive supervision help children feel secure.', image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1100&q=88', icon: ShieldCheck, tone: 'mint' },
  { title: 'Indoor & outdoor play', tag: 'PLAY', text: 'Room to move, imagine, climb and build confidence through age-appropriate active play.', image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1100&q=88', icon: Shapes, tone: 'lilac' },
  { title: 'Daycare support', tag: 'GROW', text: 'A calm, caring rhythm for families looking for extended-day support.', image: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1100&q=88', icon: Clock3, tone: 'blue' },
  { title: 'Everyday wellbeing', tag: 'WELLBEING', text: 'Clean surroundings and attentive everyday care for little learners.', image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1100&q=88', icon: HeartPulse, tone: 'yellow' },
  { title: 'Transport assistance', tag: 'JOURNEY', text: 'Connect with the school team for route information and family travel support.', image: 'https://images.unsplash.com/photo-1544776193-32d404ae6084?auto=format&fit=crop&w=1100&q=88', icon: Bus, tone: 'rose' },
]

export default function Facilities() {
  return <div className="campus-page">
    <section className="campus-hero">
      <div className="campus-hero-image"><img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2000&q=90" alt="Bright school campus" /></div>
      <div className="campus-hero-shade" />
      <div className="container campus-hero-content">
        <div className="campus-breadcrumb"><Link to="/">Home</Link><span>/</span><b>Facilities</b></div>
        <span className="campus-kicker"><Sparkles size={14}/> A PLACE TO LEARN, PLAY & GROW</span>
        <h1>Spaces that make<br/><em>little things possible.</em></h1>
        <p>Thoughtful spaces and everyday care create room for curiosity, confidence and joyful discovery.</p>
        <Link className="campus-hero-cta" to="/contact">Explore our campus <ArrowRight size={17}/></Link>
      </div>
      <div className="campus-hero-note"><span>01</span><div><b>Made for little explorers</b><small>Comfort, care and discovery in every school day</small></div></div>
    </section>

    <section className="section campus-intro-section"><div className="container campus-intro-row"><div><span className="eyebrow">CAMPUS HIGHLIGHTS</span><h2>Every corner has a<br/><em>purpose.</em></h2></div><p>From the first hello in the classroom to the last game in the play area, we want each space to feel welcoming, engaging and suited to early childhood.</p></div></section>

    <section className="campus-facilities-section"><div className="container"><div className="campus-facility-grid">{facilities.map((item, index) => { const Icon = item.icon; return <article className={`campus-facility-card ${item.tone}`} key={item.title}><div className="campus-facility-image"><img src={item.image} alt={item.title} loading="lazy"/><span className="campus-facility-tag">{item.tag}</span></div><div className="campus-facility-copy"><span className="campus-facility-icon"><Icon size={20}/></span><span className="campus-facility-number">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p><Link to="/contact" className="text-link">Ask about this facility <ArrowUpRight size={16}/></Link></div></article> })}</div></div></section>

    <section className="campus-care-band"><div className="container campus-care-inner"><div className="campus-care-image"><img src="https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1100&q=88" alt="Children learning and playing together" loading="lazy"/><span><Camera size={17}/> A day at Kaustubh Kids</span></div><div className="campus-care-copy"><span className="eyebrow">THE LITTLE DETAILS MATTER</span><h2>Care that helps<br/><em>confidence bloom.</em></h2><p>A positive early-years environment is built through more than rooms and equipment. It comes from kind interactions, predictable routines, active supervision and opportunities for every child to participate.</p><div className="campus-care-points"><span><i>01</i> Warm, welcoming routines</span><span><i>02</i> Play with a purpose</span><span><i>03</i> Respect for every little learner</span></div><Link to="/admission" className="btn btn-primary">Plan a school visit <ArrowRight size={16}/></Link></div></div></section>
    <CTASection />
  </div>
}
