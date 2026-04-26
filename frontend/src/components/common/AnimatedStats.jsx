import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { useCountUp } from '../../hooks/useFetch'

function StatCard({ value, label, icon, index, started }) {
  const count = useCountUp(value, 2000, started)
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={started ? { opacity: 1, y: 0 } : {}} transition={{ delay: index * 0.15, duration: 0.6 }}>
      <div className="card p-8 text-center hover:border-solar-700/50 transition-all duration-300">
        <div className="text-3xl mb-3">{icon}</div>
        <div className="stat-number mb-2">{started ? count : '0'}</div>
        <p className="text-gray-400 text-sm font-body">{label}</p>
      </div>
    </motion.div>
  )
}

export default function AnimatedStats({ content }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const statsData = [
    { value: content?.stats_installations || '2500+', label: 'Installations Done',   icon: '⚡' },
    { value: content?.stats_capacity      || '50 MW', label: 'Capacity Installed',   icon: '🌞' },
    { value: content?.stats_clients       || '2000+', label: 'Happy Customers',       icon: '😊' },
    { value: content?.stats_years         || '10+',   label: 'Years of Experience',   icon: '🏆' },
  ]
  return (
    <section className="section-padding" ref={ref}>
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="badge-green mb-3">Our Impact</span>
          <h2 className="section-title mt-3">Numbers That <span className="gradient-text">Speak</span></h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((s, i) => <StatCard key={s.label} {...s} index={i} started={inView} />)}
        </div>
      </div>
    </section>
  )
}
