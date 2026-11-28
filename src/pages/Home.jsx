import { ArrowRight, ArrowUpRight, BookOpen, Heart, ShieldCheck, Sparkles, Star, Users, GraduationCap, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import ProgramCard from '../components/ProgramCard'
import FacilityCard from '../components/FacilityCard'
import CTASection from '../components/CTASection'
import EnquiryForm from '../components/EnquiryForm'
import { facilities, galleryItems, programs } from '../data/siteData'

const heroImage = '/kaustubh-school-building.png'
export default function Home() {
  return <>
    <section className="hero-section hero-campus-section">
      <div className="hero-campus-image" aria-hidden="true"><img src={heroImage} alt="" /></div>
      <div className="hero-campus-overlay" />
      <div className="container hero-campus-content">
        <div className="hero-copy hero-campus-copy">
          <div className="admission-pill"><span className="pill-spark">✳</span> A premier early learning center in Kanpur Nagar</div>
          <h1>Nurturing young minds for a <span>bright future.</span></h1>
          <p className="hero-description">Welcome to <b>Kaustubh Kids Pre School</b>. A safe, joyful and stimulating environment where children learn, play, explore and grow with confidence.</p>
          <div className="hero-actions"><Link to="/admission" className="btn btn-primary btn-large">Apply for admission <ArrowRight size={18} /></Link><Link to="/about" className="btn btn-outline btn-large">Discover our school <ArrowUpRight size={17} /></Link></div>
          <div className="hero-trust"><span><ShieldCheck size={17} /> Caring environment</span><span><Star size={17} /> Learning through play</span></div>
        </div>
      </div>
      <div className="hero-campus-wave" />
    </section>

    <section className="admission-notice-wrap" aria-label="Admission announcement">
      <div className="container">
        <div className="admission-notice">
          <span className="notice-icon"><Sparkles size={22} /></span>
          <div className="notice-title"><small>ADMISSIONS OPEN</small><strong>Session 2026–2027</strong></div>
          <span className="notice-divider" />
          <span className="limited-seats"><span className="notice-pulse" /> Limited seats · Enquire today</span>
          <p>Give your child a joyful start to learning at Kaustubh Kids.</p>
          <Link to="/admission" className="notice-cta">Apply now <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>

    <section className="container hero-stats hero-campus-stats">
      <div><span className="stat-icon stat-orange"><Users /></span><div><b>Happy learners</b><small>A welcoming community</small></div></div>
      <div><span className="stat-icon stat-purple"><GraduationCap /></span><div><b>Small-group care</b><small>Individual attention</small></div></div>
      <div><span className="stat-icon stat-green"><ShieldCheck /></span><div><b>Child-first approach</b><small>Care in every little step</small></div></div>
      <div><span className="stat-icon stat-blue"><Sparkles /></span><div><b>Joyful learning</b><small>Curiosity encouraged</small></div></div>
    </section>

    <section className="section section-programs section-programs-premium">
      <div className="container">
        <div className="programs-section-heading">
          <div><span className="eyebrow">OUR CURRICULUM</span><h2>Little learners.<br/><em>Big possibilities.</em></h2></div>
          <div className="programs-heading-aside"><span className="programs-count"><b>04</b> joyful learning stages</span><p>Thoughtfully designed programmes that meet children where they are and help every little learner take their next confident step.</p><Link to="/academics" className="programs-heading-link">Discover our approach <ArrowUpRight size={16}/></Link></div>
        </div>
        <div className="program-grid">{programs.map((program, i) => <ProgramCard key={program.title} program={program} index={i} />)}</div>
        <div className="programs-bottom-note"><span><span className="programs-note-dot"/> A happy start, at every age</span><Link to="/academics" className="btn btn-outline">Explore all programmes <ArrowUpRight size={16} /></Link></div>
      </div>
    </section>

    <section className="section about-preview">
      <div className="container about-grid">
        <div className="about-photo-wrap"><img src="/happy-kids-banner.png" alt="Children enjoying outdoor play at preschool" /><div className="photo-caption"><span>✿</span><div><b>Growing together</b><small>One happy day at a time</small></div></div><span className="photo-dot-pattern" /></div>
        <div className="about-copy"><span className="eyebrow">A LITTLE ABOUT US</span><h2>A happy place for <em>little wonders.</em></h2><p>At Kaustubh Kids, we believe childhood should be full of wonder. Our learning environment encourages children to ask questions, make friends, try new things and grow at their own pace.</p><div className="about-points"><div><span className="check-bubble"><Heart size={17} /></span><div><b>Child-centred learning</b><small>Every child is valued and encouraged.</small></div></div><div><span className="check-bubble green"><ShieldCheck size={17} /></span><div><b>Care you can feel</b><small>A thoughtful, supportive school environment.</small></div></div></div><Link to="/about" className="text-link">Discover our story <ArrowUpRight size={16} /></Link></div>
      </div>
    </section>

    <section className="section facilities-section">
      <div className="container"><SectionHeading eyebrow="MADE FOR LITTLE EXPLORERS" title="A space to discover, create & thrive" text="Thoughtful spaces and everyday experiences that make learning meaningful." />
        <div className="facility-grid">{facilities.map((item, i) => <FacilityCard key={item.title} item={item} index={i} />)}</div>
      </div>
    </section>

    <section className="section gallery-preview">
      <div className="container"><div className="section-row-heading"><SectionHeading align="left" eyebrow="LIFE AT KAUSTUBH KIDS" title="Little moments. Lovely memories." text="A peek into the smiles, discoveries and everyday adventures at school." /><Link to="/gallery" className="text-link desktop-link">View full gallery <ArrowUpRight size={16} /></Link></div>
        <div className="gallery-strip">{galleryItems.slice(0, 4).map((item, i) => <Link to="/gallery" className={`gallery-tile gallery-tile-${i}`} key={item.title}><img src={item.image} alt={item.title} /><span>{item.title}</span></Link>)}</div>
        <div className="mobile-center"><Link to="/gallery" className="text-link">View full gallery <ArrowUpRight size={16} /></Link></div>
      </div>
    </section>

    <section className="section admission-preview">
      <div className="container admission-preview-grid">
        <div className="admission-preview-copy"><span className="eyebrow">YOUR CHILD'S NEXT CHAPTER</span><h2>Let's make their first school memories <em>beautiful.</em></h2><p>We would love to meet you and show you around our learning spaces. Share a few details and our team can connect with you.</p><div className="visit-points"><span><span>01</span> Share an enquiry</span><span><span>02</span> Plan a school visit</span><span><span>03</span> Meet our team</span></div></div>
        <div className="home-form-card"><div className="form-card-heading"><div><span className="eyebrow">WE'RE HERE TO HELP</span><h3>Request a call back</h3></div><span className="form-card-icon"><ArrowUpRight /></span></div><EnquiryForm compact /></div>
      </div>
    </section>
    <CTASection />
  </>
}
