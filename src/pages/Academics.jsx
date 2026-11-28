import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Baby, Blocks, BookOpen, Brain, Music2, Palette, Puzzle, Sparkles, Star } from 'lucide-react'
import CTASection from '../components/CTASection'
import SectionHeading from '../components/SectionHeading'

const programmes = [
  { title: 'Playgroup', age: '1.5 – 2.5 years', number: '01', icon: Baby, tone: 'peach', image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=88', summary: 'A gentle first step into group learning, play and discovery.', points: ['Sensory exploration', 'Social bonding', 'Songs, stories & movement'] },
  { title: 'Nursery', age: '2.5 – 3.5 years', number: '02', icon: Blocks, tone: 'yellow', image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=900&q=88', summary: 'Building confidence through language, creativity and playful routines.', points: ['Early phonics & vocabulary', 'Numbers and sorting', 'Tracing, art & craft'] },
  { title: 'LKG', age: '3.5 – 4.5 years', number: '03', icon: BookOpen, tone: 'mint', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=88', summary: 'Strengthening early concepts and readiness for the next stage.', points: ['Reading readiness', 'Number concepts', 'Environmental awareness'] },
  { title: 'UKG', age: '4.5 – 5.5 years', number: '04', icon: Star, tone: 'blue', image: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=900&q=88', summary: 'Preparing children for a confident transition to primary school.', points: ['Sentence construction', 'Logic & problem solving', 'Independent learning habits'] },
]
const approaches = [
  { icon: Brain, title: 'Think & discover', text: 'Hands-on experiences encourage children to ask questions, explore ideas and make connections.' },
  { icon: Palette, title: 'Create & express', text: 'Art, craft and imaginative play give children room to communicate in their own ways.' },
  { icon: Music2, title: 'Move & connect', text: 'Songs, rhythm, movement and group play nurture expression and social confidence.' },
  { icon: Puzzle, title: 'Play & practise', text: 'Purposeful play helps little learners practise skills in a joyful, low-pressure setting.' },
]

export default function Academics() {
  return <div className="academics-page">
    <section className="academics-hero">
      <div className="academics-hero-photo"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=90" alt="Children learning in a bright classroom"/></div><div className="academics-hero-overlay"/>
      <div className="container academics-hero-content"><div className="campus-breadcrumb"><Link to="/">Home</Link><span>/</span><b>Academics</b></div><span className="academics-kicker"><Sparkles size={14}/> OUR CURRICULUM</span><h1>Little learners.<br/><em>Big possibilities.</em></h1><p>Age-appropriate programmes designed to build confidence, curiosity and a lifelong love of learning.</p><Link to="/admission" className="academics-hero-cta">Find the right programme <ArrowRight size={17}/></Link><div className="academics-hero-stamp"><span>4</span><small>FOUNDATION<br/>PROGRAMMES</small></div></div>
    </section>

    <section className="academics-program-section"><div className="container"><SectionHeading eyebrow="FOUNDATIONAL PROGRAMMES" title="A little step for every big beginning" text="Each stage is thoughtfully shaped around children's age, interests and developing abilities."/><div className="academics-program-grid">{programmes.map((program) => { const Icon = program.icon; return <article className={`academics-program-card ${program.tone}`} key={program.title}><div className="academics-program-image"><img src={program.image} alt={`${program.title} learning programme`} loading="lazy"/><span className="academics-program-index">{program.number}</span></div><div className="academics-program-body"><div className="academics-program-meta"><span className="academics-program-icon"><Icon size={20}/></span><span className="age-pill">{program.age}</span></div><h3>{program.title}</h3><p>{program.summary}</p><ul>{program.points.map(point => <li key={point}>{point}</li>)}</ul><Link to="/admission" className="text-link">Enquire about {program.title} <ArrowUpRight size={16}/></Link></div></article> })}</div></div></section>

    <section className="academics-approach-section"><div className="container academics-approach-layout"><div className="academics-approach-copy"><span className="eyebrow">HOW CHILDREN LEARN</span><h2>Learning should feel<br/><em>like childhood.</em></h2><p>Young children learn in many ways. Our approach brings together guided activities, creative expression, movement and meaningful play.</p><Link to="/facilities" className="text-link">Explore our learning spaces <ArrowUpRight size={16}/></Link><div className="academics-approach-photo"><img src="https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1100&q=88" alt="Preschool children working together" loading="lazy"/></div></div><div className="academics-approach-grid">{approaches.map((item, i) => { const Icon = item.icon; return <article className="academics-approach-card" key={item.title}><span className="academics-approach-number">0{i + 1}</span><span className="academics-approach-icon"><Icon size={23}/></span><h3>{item.title}</h3><p>{item.text}</p></article> })}</div></div></section>

    <section className="academics-day-section"><div className="container"><SectionHeading eyebrow="A DAY OF DISCOVERY" title="A happy rhythm to the day" text="A balanced routine creates time for connection, focused activities, movement and rest."/><div className="academics-day-grid"><article><span>09:00</span><b>Welcome & settle in</b><small>Warm greetings, circle time and a happy start.</small></article><article><span>10:00</span><b>Explore & learn</b><small>Age-appropriate guided learning and discovery.</small></article><article><span>11:30</span><b>Move & create</b><small>Outdoor play, music, art and active experiences.</small></article><article><span>12:30</span><b>Reflect & wrap up</b><small>Stories, sharing and a positive goodbye.</small></article></div><p className="academics-day-note">* Daily timings are indicative and may vary by programme and school schedule.</p></div></section>
    <CTASection />
  </div>
}
