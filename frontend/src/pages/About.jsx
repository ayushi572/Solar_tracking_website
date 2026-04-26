import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircleIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

const milestones = [
  { year: '2014', event: 'Company founded in Nagpur with 5 installations' },
  { year: '2016', event: 'Achieved MNRE certification, expanded to 3 cities' },
  { year: '2018', event: 'First commercial megawatt installation completed' },
  { year: '2020', event: '500+ installations milestone, ISO 9001 certified' },
  { year: '2022', event: '1000+ happy customers, expanded to 10 cities' },
  { year: '2024', event: '2500+ installations, 50 MW cumulative capacity' },
]

const team = [
  { name: 'Arjun Sharma', role: 'Founder & CEO',           emoji: '👨‍💼', years: '15 yrs solar exp.' },
  { name: 'Priya Patel',  role: 'Chief Technical Officer', emoji: '👩‍🔬', years: 'IIT Bombay, EE' },
  { name: 'Rohit Mehta',  role: 'Head of Installations',   emoji: '👷',  years: '1000+ installs' },
  { name: 'Kavya Nair',   role: 'Customer Success Lead',   emoji: '👩‍💻', years: '4.9★ satisfaction' },
]

export default function About() {
  return (
    <>
      <Helmet><title>About Us – SolarCo | India's Trusted Solar Company</title></Helmet>

      <section className="pt-32 pb-16 bg-hero-pattern">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="badge-green mb-4">Our Story</span>
            <h1 className="section-title mt-3 mb-6">About <span className="gradient-text">SolarCo</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">A decade of powering India's solar revolution — from small homes in Nagpur to large commercial complexes across Maharashtra.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              { icon: '🎯', title: 'Our Mission', text: 'To make clean, affordable solar energy accessible to every Indian home and business, reducing carbon emissions and energy costs simultaneously.' },
              { icon: '🌟', title: 'Our Vision',  text: 'A solar-powered India where every rooftop generates clean energy, every household achieves energy independence, and every rupee saved goes back into families.' },
            ].map(({ icon, title, text }, i) => (
              <motion.div key={title} initial={{ opacity: 0, x: i === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card-hover p-8">
                <div className="text-4xl mb-4">{icon}</div>
                <h2 className="font-display font-bold text-2xl text-white mb-3">{title}</h2>
                <p className="text-gray-400 leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mb-12"><h2 className="section-title">Our Core <span className="gradient-text">Values</span></h2></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: '⚡', title: 'Quality First',   desc: 'Only Tier-1 panels and certified components' },
              { icon: '🤝', title: 'Customer Trust',  desc: 'Transparent pricing, no hidden charges ever' },
              { icon: '🌿', title: 'Sustainability',  desc: 'Every install offsets tonnes of CO₂ emissions' },
              { icon: '🔧', title: 'After-Sale Care', desc: 'Lifetime support and annual maintenance plans' },
            ].map(({ icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card p-6 text-center">
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-display font-semibold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-800/40">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="badge-green mb-3">Our Journey</span>
            <h2 className="section-title mt-3">10 Years of <span className="gradient-text">Excellence</span></h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {milestones.map(({ year, event }, i) => (
              <motion.div key={year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex gap-6 mb-6">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-12 rounded-xl bg-solar-900/60 border border-solar-700/40 flex items-center justify-center text-solar-400 font-display font-bold text-sm flex-shrink-0">{year}</div>
                  {i < milestones.length - 1 && <div className="w-0.5 flex-1 bg-gradient-to-b from-solar-700/40 to-transparent mt-2" />}
                </div>
                <div className="card p-4 mb-6 flex-1 flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-solar-400 mr-3 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="badge-green mb-3">Our Team</span>
            <h2 className="section-title mt-3">The People Behind <span className="gradient-text">SolarCo</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, emoji, years }, i) => (
              <motion.div key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card-hover p-6 text-center">
                <div className="text-5xl mb-4">{emoji}</div>
                <h3 className="font-display font-semibold text-white mb-1">{name}</h3>
                <p className="text-solar-400 text-sm mb-2">{role}</p>
                <p className="text-gray-500 text-xs">{years}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-800/40">
        <div className="container-custom text-center">
          <h2 className="section-title mb-4">Want to Work With Us?</h2>
          <p className="section-subtitle mb-8 max-w-xl mx-auto">Let's discuss how we can power your home or business with solar energy.</p>
          <Link to="/contact" className="btn-primary text-base px-8 py-4">Get in Touch <ArrowRightIcon className="w-5 h-5" /></Link>
        </div>
      </section>
    </>
  )
}
