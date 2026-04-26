import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPinIcon, BoltIcon, XMarkIcon } from '@heroicons/react/24/outline'
import BeforeAfterSlider from '../components/common/BeforeAfterSlider'
import { publicAPI } from '../services/api'

const PLACEHOLDER = [
  { _id:'1', title:'Sharma Residence – 5kW', location:'Nagpur', capacity:'5 kW', type:'residential', savings:'₹49,200/yr', description:'Rooftop solar for 3BHK. Bill dropped from ₹4,500 to ₹300/month.' },
  { _id:'2', title:'Patel Industries – 100kW', location:'Wardha', capacity:'100 kW', type:'commercial', savings:'₹12,00,000/yr', description:'Large rooftop for textile unit. ROI in 3 years.' },
  { _id:'3', title:'Green Heights – 25kW', location:'Amravati', capacity:'25 kW', type:'commercial', savings:'₹3,60,000/yr', description:'Common area solar for 120-unit apartment complex.' },
  { _id:'4', title:'Kumar Farmhouse – 3kW', location:'Nagpur Rural', capacity:'3 kW', type:'residential', savings:'₹28,800/yr', description:'Off-grid solar + battery backup.' },
  { _id:'5', title:'City Hospital – 50kW', location:'Chandrapur', capacity:'50 kW', type:'commercial', savings:'₹6,00,000/yr', description:'Solar for critical healthcare with battery backup.' },
  { _id:'6', title:'Mehta Steel – 500kW', location:'Butibori', capacity:'500 kW', type:'industrial', savings:'₹45,00,000/yr', description:'Ground-mounted solar with SCADA monitoring.' },
]
const FILTERS = ['all','residential','commercial','industrial']

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading]   = useState(true)
  const [filter, setFilter]     = useState('all')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    publicAPI.getProjects()
      .then(r => setProjects(r.data.data?.length ? r.data.data : PLACEHOLDER))
      .catch(() => setProjects(PLACEHOLDER))
      .finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'all' ? projects : projects.filter(p => p.type === filter)

  return (
    <>
      <Helmet><title>Projects – SolarCo</title></Helmet>
      <section className="pt-32 pb-16 bg-hero-pattern">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <span className="badge-green mb-4">Our Work</span>
            <h1 className="section-title mt-3 mb-6">Solar <span className="gradient-text">Projects</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">2,500+ successful installations. See real before/after transformations.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-dark-800/40">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="section-title">Before &amp; After <span className="gradient-text">Transformation</span></h2>
            <p className="text-gray-400 mt-3">Drag the slider to compare</p>
          </div>
          <div className="max-w-3xl mx-auto"><BeforeAfterSlider /></div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-xl font-body font-medium text-sm capitalize transition-all border ${filter===f ? 'bg-solar-900/40 border-solar-600 text-solar-400' : 'border-gray-700 text-gray-400 hover:border-gray-600 hover:text-white'}`}>
                {f==='all'?'🌟 All':f==='residential'?'🏠 Residential':f==='commercial'?'🏢 Commercial':'🏭 Industrial'}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_,i) => <div key={i} className="card h-64 animate-pulse bg-dark-700/50" />)}
            </div>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filtered.map(p => (
                  <motion.div key={p._id} layout initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }}
                    className="card-hover cursor-pointer overflow-hidden group" onClick={() => setSelected(p)}>
                    <div className="h-48 bg-dark-700/60 relative overflow-hidden flex items-center justify-center">
                      {p.mainImageUrl
                        ? <img src={p.mainImageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        : <div className="text-6xl">{p.type==='residential'?'🏠':p.type==='commercial'?'🏢':'🏭'}</div>
                      }
                      <div className="absolute top-3 right-3">
                        <span className={`badge text-xs capitalize ${p.type==='residential'?'bg-blue-900/60 text-blue-300 border-blue-700/40':p.type==='commercial'?'bg-amber-900/60 text-amber-300 border-amber-700/40':'bg-purple-900/60 text-purple-300 border-purple-700/40'}`}>{p.type}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-semibold text-white mb-2 line-clamp-1">{p.title}</h3>
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <span className="flex items-center gap-1"><MapPinIcon className="w-3.5 h-3.5" />{p.location}</span>
                        <span className="flex items-center gap-1"><BoltIcon className="w-3.5 h-3.5" />{p.capacity}</span>
                      </div>
                      {p.savings && <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-solar-900/30 border border-solar-800/40"><span className="text-solar-400 text-xs font-semibold">💰 {p.savings}</span></div>}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}>
            <motion.div initial={{ scale:0.95 }} animate={{ scale:1 }} exit={{ scale:0.95 }}
              className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-6 border-b border-gray-800">
                <h2 className="font-display font-bold text-xl text-white">{selected.title}</h2>
                <button onClick={() => setSelected(null)} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"><XMarkIcon className="w-5 h-5" /></button>
              </div>
              {(selected.beforeImageUrl || selected.afterImageUrl) && (
                <div className="p-6 border-b border-gray-800">
                  <BeforeAfterSlider beforeSrc={selected.beforeImageUrl} afterSrc={selected.afterImageUrl} />
                </div>
              )}
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {[['Location',selected.location],['Capacity',selected.capacity],['Type',selected.type],['Savings',selected.savings]].map(([l,v]) => v && (
                    <div key={l} className="bg-dark-700/50 rounded-xl p-3">
                      <p className="text-gray-500 text-xs mb-1">{l}</p>
                      <p className="text-white font-medium capitalize">{v}</p>
                    </div>
                  ))}
                </div>
                {selected.description && <p className="text-gray-400 leading-relaxed">{selected.description}</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
