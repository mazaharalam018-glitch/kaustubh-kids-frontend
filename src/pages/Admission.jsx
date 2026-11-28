import PageHero from '../components/PageHero'
import EnquiryForm from '../components/EnquiryForm'
import { CheckCircle2, ClipboardList, CalendarCheck, Users } from 'lucide-react'

export default function Admission() {
  return <>
    <PageHero eyebrow="ADMISSIONS 2026–2027" title="Let's start their next little adventure." text="Tell us a little about your family and the programme you're interested in. We'd be happy to help." />
    <section className="section"><div className="container admission-page-grid"><div className="admission-info"><span className="eyebrow">A SIMPLE FIRST STEP</span><h2>We can't wait to meet you.</h2><p>Share your details using the enquiry form. The school team can then connect with you about programme availability, school visits and next steps.</p><div className="admission-steps"><div><span><ClipboardList /></span><div><b>Send an enquiry</b><small>Tell us about your child and preferred programme.</small></div></div><div><span><CalendarCheck /></span><div><b>Arrange a visit</b><small>Get to know the school and learning environment.</small></div></div><div><span><Users /></span><div><b>Talk with our team</b><small>Discuss your questions and admission information.</small></div></div></div><div className="admission-reminder"><CheckCircle2 /><span><b>Admissions open for 2026–2027</b><small>Contact the school to confirm current availability and required documents.</small></span></div></div><div className="form-panel"><div className="form-panel-heading"><span className="eyebrow">ADMISSION ENQUIRY</span><h3>Tell us about your little one</h3><p>Fields marked with * are required.</p></div><EnquiryForm /></div></div></section>
  </>
}
