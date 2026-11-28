import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { galleryItems } from '../data/siteData'

const filters = ['All', 'Classroom', 'Activities', 'Events', 'Celebrations']
export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const items = filter === 'All' ? galleryItems : galleryItems.filter(item => item.category === filter)
  return <>
    <PageHero eyebrow="A GLIMPSE OF SCHOOL LIFE" title="Little moments, big memories." text="A gallery of learning, laughter, creativity and everyday discoveries." />
    <section className="section"><div className="container"><SectionHeading eyebrow="THE KAUSTUBH KIDS ALBUM" title="A little peek into our world" text="Browse moments from our learning spaces and school activities." /><div className="gallery-filters">{filters.map(f => <button className={filter === f ? 'active' : ''} onClick={() => setFilter(f)} key={f}>{f}</button>)}</div><div className="gallery-grid">{items.map((item, i) => <button className="gallery-card" key={item.title} onClick={() => setSelected(item)}><img src={item.image} alt={item.title} /><span className="gallery-card-overlay"><span>{item.category}</span><b>{item.title}</b><ZoomIn /></span></button>)}</div></div></section>
    {selected && <div className="lightbox" onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image"><X /></button><img src={selected.image} alt={selected.title} onClick={e => e.stopPropagation()} /><p>{selected.title}</p></div>}
  </>
}
