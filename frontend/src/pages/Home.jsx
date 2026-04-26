import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { BoltIcon, ShieldCheckIcon, CurrencyRupeeIcon, PhoneIcon, ArrowRightIcon, StarIcon, CheckCircleIcon } from '@heroicons/react/24/outline'
import AnimatedStats from '../components/common/AnimatedStats'
import SavingsCalculator from '../components/common/SavingsCalculator'
import LeadForm from '../components/common/LeadForm'
import { publicAPI } from '../services/api'

const benefits = [
  { icon: <CurrencyRupeeIcon className="w-6 h-6" />, title: 'Reduce Bills by 90%',  desc: 'Cut your electricity costs dramatically and enjoy savings for 25+ years.' },
  { icon: <BoltIcon className="w-6 h-6" />,           title: 'Energy Independence',  desc: 'Generate your own clean power and become free from grid dependency.' },
  { icon: <ShieldCheckIcon className="w-6 h-6" />,    title: '25-Year Warranty',     desc: 'Industry-leading warranty on panels and 5-year warranty on inverters.' },
  { icon: <CheckCircleIcon className="w-6 h-6" />,    title: 'MNRE Certified',       desc: 'Government-approved installer eligible for PM Surya Ghar subsidy.' },
]

export default function Home() {
  const [content, setContent] = useState({})
  const [reviews, setReviews] = useState([])
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    publicAPI.getContent().then(r => setContent(r.data.data || {})).catch(() => {})
    publicAPI.getReviews({ featured: true }).then(r => setReviews(r.data.data?.slice(0, 3) || [])).catch(() => {})
  }, [])

  return (
    <>
      <Helmet>
        <title>SolarCo – Premium Solar Solutions | Nagpur, Maharashtra</title>
        <meta name="description" content="India's trusted solar energy company. MNRE certified. Premium residential and commercial solar installations." />
      </Helmet>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-pattern">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-solar-700/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-solar-500/10 rounded-full blur-2xl animate-float" />
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(34,197,94,0.3) 1px, transparent 1px),linear-gradient(90deg,rgba(34,197,94,0.3) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>
        <div className="container-custom relative z-10 pt-24 pb-16" ref={ref}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
              <div className="badge-green inline-flex mb-6">
                <span className="w-2 h-2 rounded-full bg-solar-400 animate-ping mr-2" />
                MNRE Certified • PM Surya Ghar Eligible
              </div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
                {content.hero_title || 'Power Your Future with'} <br />
                <span className="gradient-text">Solar Energy</span>
              </h1>
              <p className="section-subtitle mb-8 max-w-lg">{content.hero_subtitle || 'Clean, affordable, and sustainable solar solutions for homes and businesses across India.'}</p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary text-base px-8 py-4">{content.hero_cta || 'Get Free Consultation'}<ArrowRightIcon className="w-5 h-5" /></Link>
                <Link to="/projects" className="btn-outline text-base px-8 py-4">View Projects</Link>
              </div>
              <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-gray-800/60">
                {[{ label: '10+ Years', sub: 'Experience' }, { label: '2500+', sub: 'Installations' }, { label: '4.9★', sub: 'Google Rating' }].map(({ label, sub }) => (
                  <div key={label}><p className="font-display font-bold text-xl gradient-text">{label}</p><p className="text-xs text-gray-500">{sub}</p></div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="card p-8 border-solar-800/30 shadow-solar">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-solar-gradient flex items-center justify-center shadow-glow">☀️</div>
                <div><h2 className="font-display font-bold text-white">Get Free Solar Quote</h2><p className="text-xs text-gray-500">Response within 2 hours</p></div>
              </div>
              <LeadForm source="contact_form" compact />
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
          <span className="text-xs font-body">Scroll to explore</span>
          <div className="w-5 h-8 border-2 border-gray-600 rounded-full flex justify-center pt-1.5">
            <div className="w-1.5 h-1.5 bg-solar-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="badge-green mb-3">Why Solar?</span>
            <h2 className="section-title mt-3">Benefits of Going <span className="gradient-text">Solar</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map(({ icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card-hover p-6">
                <div className="w-12 h-12 rounded-xl bg-solar-900/50 border border-solar-800/40 flex items-center justify-center text-solar-400 mb-4">{icon}</div>
                <h3 className="font-display font-semibold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatedStats content={content} />
      <SavingsCalculator />

      {/* SERVICES PREVIEW */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="badge-green mb-3">Our Services</span>
            <h2 className="section-title mt-3">Solar Solutions for <span className="gradient-text">Every Need</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { emoji: '🏠', title: 'Residential Solar', desc: 'Perfect for homes. Reduce your electricity bills, earn through net metering, and get up to ₹78,000 government subsidy.', features: ['1kW – 10kW systems', 'PM Surya Ghar subsidy', 'Net metering enabled', '25-yr panel warranty'] },
              { emoji: '🏢', title: 'Commercial Solar',  desc: 'Scale your savings with rooftop solar for offices, factories, and commercial establishments.',             features: ['10kW – 1MW+ systems', 'Accelerated depreciation', 'Grid-tie & hybrid', 'Remote monitoring'] },
            ].map(({ emoji, title, desc, features }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="card-hover p-8">
                <div className="text-4xl mb-4">{emoji}</div>
                <h3 className="font-display font-bold text-2xl text-white mb-3">{title}</h3>
                <p className="text-gray-400 leading-relaxed mb-5">{desc}</p>
                <ul className="space-y-2 mb-6">
                  {features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircleIcon className="w-4 h-4 text-solar-400 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="btn-outline text-sm">Learn More <ArrowRightIcon className="w-4 h-4" /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS PREVIEW */}
      {reviews.length > 0 && (
        <section className="section-padding bg-dark-800/40">
          <div className="container-custom">
            <div className="text-center mb-12">
              <span className="badge-green mb-3">Customer Reviews</span>
              <h2 className="section-title mt-3">What Our Clients <span className="gradient-text">Say</span></h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <motion.div key={r._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card p-6">
                  <div className="flex text-amber-400 gap-0.5 mb-3">
                    {[...Array(5)].map((_, j) => <StarIcon key={j} className={`w-4 h-4 ${j < r.rating ? 'fill-current' : 'opacity-30'}`} />)}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">"{r.text}"</p>
                  <div className="flex items-center gap-3">
                    {r.authorPhoto
                      ? <img src={r.authorPhoto} alt={r.authorName} className="w-9 h-9 rounded-full object-cover" />
                      : <div className="w-9 h-9 rounded-full bg-solar-800 flex items-center justify-center text-solar-300 font-bold text-sm">{r.authorName?.[0]}</div>}
                    <div><p className="text-sm font-medium text-white">{r.authorName}</p><p className="text-xs text-gray-500">Verified Customer</p></div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/reviews" className="btn-outline">View All Reviews <ArrowRightIcon className="w-4 h-4" /></Link>
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl bg-solar-gradient p-12 md:p-16 text-center">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, white 0%, transparent 50%), radial-gradient(circle at 70% 50%, white 0%, transparent 50%)' }} />
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">Ready to Switch to Solar?</h2>
              <p className="text-solar-100 text-lg mb-8 max-w-xl mx-auto">Get a free site assessment and customized quote today. Join 2,500+ happy customers.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-solar-700 font-display font-bold rounded-xl hover:bg-solar-50 transition-colors shadow-lg">
                  <PhoneIcon className="w-5 h-5" /> Book Free Site Visit
                </Link>
                <a href="tel:+919876543210" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/40 text-white font-display font-semibold rounded-xl hover:bg-white/10 transition-colors">
                  📞 Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
