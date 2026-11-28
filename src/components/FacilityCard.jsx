import * as Icons from 'lucide-react'
export default function FacilityCard({ item, index }) {
  const Icon = Icons[item.icon] || Icons.Sparkles
  return <article className={`facility-card facility-${index % 4}`}>
    <span className="facility-icon"><Icon size={23} /></span>
    <h3>{item.title}</h3><p>{item.text}</p>
  </article>
}
