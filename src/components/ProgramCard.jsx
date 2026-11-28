import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ProgramCard({ program, index }) {
  return (
    <article className={`program-card program-card-premium ${program.color}`}>
      <Link to="/admission" className="program-card-image" aria-label={`Enquire about ${program.title}`}>
        <img src={program.image} alt={`${program.title} preschool learning activities`} loading="lazy" />
        <span className="program-image-shade" />
        <span className="program-image-label">FOUNDATION STAGE <b>0{index + 1}</b></span>
        <span className="program-age-overlay">{program.age}</span>
      </Link>
      <div className="program-card-content">
        <div className="program-card-heading">
          <span className="program-emoji" aria-hidden="true">{program.icon}</span>
          <span className="program-stage">PROGRAMME 0{index + 1}</span>
        </div>
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <div className="program-card-bottom">
          <span className="program-learning-note"><Check size={14} /> Learning through play</span>
          <Link to="/admission" className="program-arrow-link" aria-label={`Explore ${program.title}`}><ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </article>
  )
}
