export default function SectionHeading({ eyebrow, title, text, align = 'center', light = false }) {
  return <div className={`section-heading align-${align} ${light ? 'heading-light' : ''}`}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
}
