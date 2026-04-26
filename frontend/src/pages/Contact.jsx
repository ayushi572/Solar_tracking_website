import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { PhoneIcon, EnvelopeIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/outline'
import LeadForm from '../components/common/LeadForm'

export default function Contact() {
  return (
    <>
      <Helmet><title>Contact Us – SolarCo</title></Helmet>
      <section className="pt-32 pb-16 bg-hero-pattern">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <span className="badge-green mb-4">Talk to an Expert</span>
            <h1 className="section-title mt-3 mb-6">Contact <span className="gradient-text">SolarCo</span></h1>
            <p className="section-subtitle max-w-xl mx-auto">Get a free site assessment and customized quote. Our experts are ready to help.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-display font-bold text-2xl text-white mb-6">Get in Touch</h2>
                <div className="space-y-5">
                  {[
                    { icon:<PhoneIcon className="w-5 h-5" />,    title:'Phone',   lines:['+91 98765 43210','+91 87654 32109'] },
                    { icon:<EnvelopeIcon className="w-5 h-5" />, title:'Email',   lines:['info@solarco.com','support@solarco.com'] },
                    { icon:<MapPinIcon className="w-5 h-5" />,   title:'Address', lines:['123 Solar Street, Sitabuldi,','Nagpur, Maharashtra 440012'] },
                    { icon:<ClockIcon className="w-5 h-5" />,    title:'Hours',   lines:['Mon–Sat: 9:00 AM – 7:00 PM','Sun: 10:00 AM – 4:00 PM'] },
                  ].map(({ icon, title, lines }) => (
                    <div key={title} className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-solar-900/50 border border-solar-800/40 flex items-center justify-center text-solar-400 flex-shrink-0">{icon}</div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">{title}</p>
                        {lines.map(l => <p key={l} className="text-gray-200 text-sm">{l}</p>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <a href="tel:+919876543210" className="flex items-center gap-3 card p-4 hover:border-solar-700/50 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-solar-gradient flex items-center justify-center shadow-glow"><PhoneIcon className="w-5 h-5 text-white" /></div>
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">Call Directly</p>
                    <p className="text-gray-500 text-xs">Speak to a solar expert now</p>
                  </div>
                  <span className="text-solar-400 group-hover:translate-x-1 transition-transform">→</span>
                </a>
                <a href={`https://wa.me/919876543210?text=${encodeURIComponent('Hi! I need solar installation info.')}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 card p-4 hover:border-green-700/50 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">WhatsApp Chat</p>
                    <p className="text-gray-500 text-xs">Get instant response</p>
                  </div>
                  <span className="text-green-400 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-3">
              <div className="card p-8">
                <h2 className="font-display font-bold text-xl text-white mb-6">Request Free Consultation</h2>
                <LeadForm source="contact_form" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-800/40">
        <div className="container-custom">
          <div className="text-center mb-10"><h2 className="section-title">Find <span className="gradient-text">Our Office</span></h2></div>
          <div className="rounded-2xl overflow-hidden h-96 border border-gray-800">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.0!2d79.0882!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x264e6db5b0a9c1c5!2sSitabuldi%2C%20Nagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1000000000000!5m2!1sen!2sin"
              width="100%" height="100%" style={{ border:0, filter:'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen loading="lazy" title="SolarCo Location" />
          </div>
        </div>
      </section>
    </>
  )
}
