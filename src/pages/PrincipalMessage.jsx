import { CheckCircle2, Heart, ShieldCheck } from 'lucide-react'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'

export default function PrincipalMessage() {
  return <>
    <PageHero eyebrow="A MESSAGE FROM OUR LEADERSHIP" title="A warm welcome to every family." text="A few words about the childhood, care and learning journey we hope to create together." />
    <section className="section"><div className="container principal-grid"><div className="principal-photo"><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85" alt="Portrait of an educator" /><div className="principal-name"><b>School Leadership</b><small>Kaustubh Kids Pre School</small></div></div><div className="principal-copy"><span className="eyebrow">OUR LEARNING PHILOSOPHY</span><h2>Every child has a spark. Let's help it shine.</h2><p>Dear Parents,</p><p>Choosing a preschool is one of the first important decisions in your child's learning journey. At Kaustubh Kids, we understand that trust, care and communication matter just as much as learning.</p><p>We aim to offer children a warm and stimulating environment where they can ask questions, make friends, create, explore and develop confidence through everyday experiences.</p><p>We look forward to building a happy partnership with your family and celebrating every little milestone along the way.</p><p className="signature">Warm regards,<br /><b>School Leadership Team</b></p><div className="principal-values"><span><CheckCircle2 /> Safety-minded care</span><span><Heart /> Holistic development</span><span><ShieldCheck /> Family partnership</span></div></div></div></section>
    <CTASection />
  </>
}
