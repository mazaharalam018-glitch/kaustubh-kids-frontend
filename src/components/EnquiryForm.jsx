import { useState } from 'react'
import { Send, CheckCircle2, ShieldCheck } from 'lucide-react'
import FormField from './FormField'

export default function EnquiryForm({ compact = false }) {
  const [sent, setSent] = useState(false)
  function submit(e) {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
  }
  return <form className={`enquiry-form ${compact ? 'form-compact' : ''}`} onSubmit={submit}>
    {sent && <div className="form-success-card"><CheckCircle2 size={21}/><div><b>Thank you for reaching out!</b><span>Your enquiry details are ready. Please contact the school directly if you need an immediate response.</span></div></div>}
    <div className="form-section-label"><span>01</span><div><b>Parent & child details</b><small>Tell us who we can help</small></div></div>
    <div className="form-grid">
      <FormField label="Parent / Guardian name" name="parent" placeholder="Your full name" required />
      <FormField label="Mobile number" name="phone" type="tel" placeholder="+91 00000 00000" required />
      <FormField label="Email address" name="email" type="email" placeholder="you@example.com" />
      <FormField label="Child's name" name="child" placeholder="Your child's name" />
    </div>
    <div className="form-section-label form-section-spaced"><span>02</span><div><b>Programme & visit preferences</b><small>Help us guide you to the right next step</small></div></div>
    <div className="form-grid">
      <FormField label="Programme of interest" name="program" options={['Playgroup', 'Nursery', 'LKG', 'UKG', 'Daycare']} required />
      <FormField label="Preferred visit date" name="date" type="date" />
      <div className="form-full"><FormField label="How can we help? (optional)" name="message" placeholder="Share any questions or details you'd like us to know..." textarea /></div>
    </div>
    <button className="btn btn-primary form-submit" type="submit">Send admission enquiry <Send size={16}/></button>
    <div className="form-privacy-note"><ShieldCheck size={15}/> Your details are requested only to help with your school enquiry.</div>
  </form>
}
