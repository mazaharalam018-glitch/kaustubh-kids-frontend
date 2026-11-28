import {
  BookOpen, Heart, ShieldCheck, Users, Sprout, Target, Eye,
  GraduationCap, Sparkles, ArrowRight, Home, ChevronRight
} from 'lucide-react'
import { Link } from 'react-router-dom'

const strengths = [
  { icon: Heart, title: 'Child-Centric Learning', text: 'Every child is encouraged to learn at their own pace.', tone: 'violet' },
  { icon: ShieldCheck, title: 'Safe & Secure Campus', text: 'A caring, secure space where children feel at home.', tone: 'green' },
  { icon: Users, title: 'Experienced Educators', text: 'Supportive teachers who make learning meaningful.', tone: 'blue' },
  { icon: Sprout, title: 'Holistic Development', text: 'Growing confidence, creativity and social skills.', tone: 'orange' },
]

const reasons = [
  { icon: GraduationCap, title: 'Age-Appropriate Curriculum', text: 'Play-based learning designed for every stage of early childhood.', tone: 'yellow' },
  { icon: Heart, title: 'Caring & Trained Staff', text: 'Warm guidance, encouragement and individual attention.', tone: 'pink' },
  { icon: ShieldCheck, title: 'Safe & Hygienic Campus', text: 'A clean, welcoming environment with child safety in mind.', tone: 'mint' },
  { icon: Sparkles, title: 'Learning Through Play', text: 'Creative activities that make every day exciting.', tone: 'lilac' },
]

export default function About() {
  return (
    <div className="about-page">
      <section className="about-banner">
        <img className="about-banner-photo" src="/kaustubh-school-building.png" alt="Kaustubh Kids preschool campus building" />
        <div className="about-banner-shade" />
        <div className="container about-banner-content">
          <div className="about-breadcrumb">
            <Link to="/"><Home size={14} /> Home</Link>
            <ChevronRight size={14} />
            <span>About Us</span>
          </div>
          <span className="about-kicker">GET TO KNOW US</span>
          <h1>About <em>Us</em></h1>
          <p>A nurturing space where young minds learn, play,<br className="desktop-break" /> explore and grow with confidence.</p>
        </div>
        <div className="about-wave" />
      </section>

      <section className="about-story-section">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-school-visual">
              <span className="about-sunburst">✳</span>
              <div className="about-school-image">
                <img src="/happy-kids-banner.png" alt="Children enjoying outdoor learning" />
                <span className="school-photo-label"><span /> Our Campus · Kanpur Nagar</span>
              </div>
              <span className="about-photo-orbit" />
            </div>
            <div className="about-story-copy">
              <span className="about-section-pill"><BookOpen size={17} /> Our Story</span>
              <h2>Welcome to <span>Kaustubh Kids</span></h2>
              <p className="about-lead">Kaustubh Kids Pre School is a premier early childhood learning center in Kanpur Nagar, committed to providing a safe, joyful and stimulating environment where every child can learn, explore and grow at their own pace.</p>
              <p>We believe the early years should be filled with curiosity, discovery and meaningful experiences. Through play-based learning, creative activities and caring guidance, we help children build the confidence and foundational skills they need for the journey ahead.</p>
              <Link to="/admission" className="about-story-link">Discover admissions <ArrowRight size={17} /></Link>
            </div>
          </div>

          <div className="about-strength-strip">
            {strengths.map(({ icon: Icon, title, text, tone }) => (
              <article className="about-strength" key={title}>
                <span className={`about-strength-icon ${tone}`}><Icon size={31} strokeWidth={2.1} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-purpose-section">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-kicker">THE HEART OF OUR SCHOOL</span>
            <h2>Our Vision <span>&</span> Mission</h2>
            <p>Everything we do begins with what is best for every child.</p>
          </div>
          <div className="about-purpose-grid">
            <article className="about-purpose-card vision-card">
              <span className="about-purpose-icon"><Eye size={34} /></span>
              <div><span className="about-card-label">OUR VISION</span><h3>Growing bright minds, building a brighter tomorrow.</h3><p>To create a joyful early-learning community where every child feels valued, confident and inspired to reach their full potential.</p></div>
              <span className="about-card-decoration" />
            </article>
            <article className="about-purpose-card mission-card">
              <span className="about-purpose-icon"><Target size={34} /></span>
              <div><span className="about-card-label">OUR MISSION</span><h3>Making every little step a meaningful one.</h3><p>To provide a safe, inclusive and stimulating environment that nurtures curiosity, creativity, kindness and a lifelong love for learning.</p></div>
              <span className="about-card-decoration" />
            </article>
          </div>
        </div>
      </section>

      <section className="about-reasons-section">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-kicker">WHY FAMILIES CHOOSE US</span>
            <h2>A happy place to <span>learn & grow</span></h2>
            <p>Little details that make a big difference in a child's everyday experience.</p>
          </div>
          <div className="about-reasons-grid">
            {reasons.map(({ icon: Icon, title, text, tone }, index) => (
              <article className={`about-reason-card ${tone}`} key={title}>
                <span className="about-reason-number">0{index + 1}</span>
                <span className="about-reason-icon"><Icon size={32} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-bottom-band">
        <div className="container about-bottom-inner">
          <div><span>LET'S BEGIN THEIR JOURNEY</span><h2>Every great journey starts with a little curiosity.</h2><p>Come and experience the Kaustubh Kids environment for yourself.</p></div>
          <Link to="/admission" className="about-bottom-button">Plan a school visit <ArrowRight size={18} /></Link>
        </div>
      </section>
    </div>
  )
}
