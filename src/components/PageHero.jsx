import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
export default function PageHero({ eyebrow, title, text, image, crumb }) {
  return <section className="page-hero">
    <div className="container page-hero-inner">
      <div className="breadcrumbs"><Link to="/"><Home size={13} /> Home</Link><ChevronRight size={13} /> <span>{crumb || title}</span></div>
      <div className="page-hero-copy"><span className="eyebrow">{eyebrow || 'KAUSTUBH KIDS'}</span><h1>{title}</h1><p>{text}</p></div>
      {image && <div className="page-hero-image"><img src={image} alt="" /></div>}
      <span className="page-blob blob-one" /><span className="page-blob blob-two" />
    </div>
  </section>
}
