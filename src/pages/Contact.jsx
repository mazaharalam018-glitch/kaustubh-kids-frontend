import { Mail, MapPin, Phone, Clock3, Send } from 'lucide-react'
import PageHero from '../components/PageHero'
import FormField from '../components/FormField'
import { school } from '../data/siteData'
import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  return <>
    <PageHero eyebrow="WE'D LOVE TO HEAR FROM YOU" title="Let's make a connection." text="Questions about admissions, programmes or school visits? Reach out and our team will be happy to help." />
    <section className="section"><div className="container contact-layout"><div className="contact-info"><span className="eyebrow">CONTACT DETAILS</span><h2>We're just a message away.</h2><p>Connect with Kaustubh Kids Pre School for admission enquiries and general information.</p><div className="contact-methods"><a href="tel:+918726007232"><span><Phone /></span><div><small>Call us</small><b>{school.phone}</b></div></a><a href="mailto:info@kaustubhkids.com"><span><Mail /></span><div><small>Email us</small><b>{school.email}</b></div></a><div><span><MapPin /></span><div><small>Visit us</small><b>{school.location}</b></div></div><div><span><Clock3 /></span><div><small>School visits</small><b>Please contact us to arrange a visit</b></div></div></div><div className="map-placeholder"><MapPin size={30} /><b>Kaustubh Kids Pre School</b><span>Mall Road, Kanpur Nagar</span><a href="https://www.google.com/maps/search/?api=1&query=Mall+Road+Kanpur+Nagar" target="_blank" rel="noreferrer">Open map directions ↗</a></div></div><div className="form-panel"><div className="form-panel-heading"><span className="eyebrow">SEND US A MESSAGE</span><h3>How can we help?</h3><p>We’ll be glad to hear from you.</p></div>{sent && <div className="success-note">Thank you for reaching out. Your message details are ready for the school team.</div>}<form onSubmit={e => { e.preventDefault(); setSent(true); e.currentTarget.reset() }}><FormField label="Your name" name="name" placeholder="Enter your name" required /><FormField label="Mobile number" name="phone" type="tel" placeholder="+91 00000 00000" required /><FormField label="Email address" name="email" type="email" placeholder="you@example.com" /><FormField label="Subject" name="subject" placeholder="What is your enquiry about?" /><FormField label="Your message" name="message" placeholder="Write your message here..." textarea required /><button className="btn btn-primary form-submit" type="submit">Send message <Send size={16} /></button></form></div></div></section>
  </>
}
