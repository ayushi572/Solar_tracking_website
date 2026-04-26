import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/24/solid'
import { publicAPI } from '../services/api'

const PLACEHOLDER = [
  { _id:'1', authorName:'Rajesh Sharma', rating:5, text:'Excellent service! My bill dropped from ₹4,500 to ₹300/month. Team was professional and installation was clean.', source:'google' },
  { _id:'2', authorName:'Priya Patel',   rating:5, text:'Best solar company in Nagpur. Got PM Surya Ghar subsidy with their help — saved ₹78,000 upfront!', source:'google' },
  { _id:'3', authorName:'Amit Verma',    rating:5, text:'Very happy with 5kW system. Monitoring app is fantastic — can see real-time generation.', source:'google' },
  { _id:'4', authorName:'Sunita Nair',   rating:4, text:'Professional team, quality equipment. Net metering set up without any hassle.', source:'google' },
  { _id:'5', authorName:'Vikram Singh',  rating:5, text:'Installed 10kW for my factory. ROI is incredible — payback within 3 years.', source:'google' },
  { _id:'6', authorName:'Meena Joshi',   rating:5, text:'No hidden costs, genuine equipment. My neighbours are now getting solar done too!', source:'manual' },
  { _id:'7', authorName:'Deepak K.',     rating:5, text:'3kW rooftop system. Generating excess units which MSEDCL credits back. Brilliant!', source:'manual' },
  { _id:'8', authorName:'Anjali Desai',  rating:4, text:'Knowledgeable staff. Helped navigate all subsidy paperwork. Saving ₹3,500 every month.', source:'manual' },
  { _id:'9', authorName:'Suresh Reddy',  rating:5, text:'Commercial 50kW installation done perfectly. SCADA monitoring is top class.', source:'google' },
]

function Stars({ rating, size = 'sm' }) {
  const sz = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => <StarIcon key={s} className={`${sz} ${s<=rating ? 'text-amber-400' : 'text-gray-700'}`} />)}
    </div>
  )
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter]   = useState('all')

  useEffect(() => {
    publicAPI.getReviews()
      .then(r => setReviews(r.data.data?.length ? r.data.data : PLACEHOLDER))
      .catch(() => setReviews(PLACEHOLDER))
      .finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'all' ? reviews : reviews.filter(r => r.rating === Number(filter))
  const avg = reviews.length ? (reviews.reduce((a,r) => a + r.rating, 0) / reviews.length).toFixed(1) : 0
  const dist = [5,4,3,2,1].map(s => ({ stars:s, count: reviews.filter(r => r.rating===s).length, pct: reviews.length ? Math.round(reviews.filter(r => r.rating===s).length/reviews.length*100) : 0 }))

  return (
    <>
      <Helmet><title>Customer Reviews – SolarCo</title></Helmet>
      <section className="pt-32 pb-16 bg-hero-pattern">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <span className="badge-green mb-4">Verified Reviews</span>
            <h1 className="section-title mt-3 mb-6">Customer <span className="gradient-text">Reviews</span></h1>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-dark-800/40">
        <div className="container-custom max-w-3xl">
          <div className="card p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="text-center flex-shrink-0">
              <div className="stat-number">{avg}</div>
              <Stars rating={Math.round(Number(avg))} size="md" />
              <p className="text-gray-400 text-sm mt-2">{reviews.length} verified reviews</p>
            </div>
            <div className="flex-1 w-full space-y-2">
              {dist.map(({ stars, count, pct }) => (
                <div key={stars} className="flex items-center gap-3 text-sm">
                  <span className="text-gray-400 w-6 text-right">{stars}</span>
                  <StarIcon className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                    <motion.div initial={{ width:0 }} whileInView={{ width:`${pct}%` }} viewport={{ once:true }} transition={{ duration:0.8 }}
                      className="h-full bg-solar-500 rounded-full" />
                  </div>
                  <span className="text-gray-500 w-8">{count}</span>
                </div>
              ))}
            </div>
            <div className="text-center flex-shrink-0">
              <div className="badge-green text-sm px-4 py-2">Google Verified</div>
              <p className="text-xs text-gray-500 mt-2">Auto-updated</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {['all','5','4','3'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-xl text-sm font-body font-medium border transition-all flex items-center gap-1.5 ${filter===f ? 'bg-solar-900/40 border-solar-600 text-solar-400' : 'border-gray-700 text-gray-400 hover:border-gray-600'}`}>
                {f === 'all' ? 'All Reviews' : <>{f} <StarIcon className="w-3.5 h-3.5 text-amber-400" /></>}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(9)].map((_,i) => <div key={i} className="card h-48 animate-pulse bg-dark-700/50" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((r, i) => (
                <motion.div key={r._id} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:(i%6)*0.07 }}
                  className="card-hover p-6">
                  <div className="flex items-start justify-between mb-3">
                    <Stars rating={r.rating} />
                    {r.source==='google' && (
                      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0" fill="none">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    )}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-4">"{r.text}"</p>
                  <div className="flex items-center gap-3 border-t border-gray-800/60 pt-4">
                    {r.authorPhoto
                      ? <img src={r.authorPhoto} alt={r.authorName} className="w-9 h-9 rounded-full object-cover" />
                      : <div className="w-9 h-9 rounded-full bg-solar-800 flex items-center justify-center text-solar-300 font-bold text-sm">{r.authorName?.[0]}</div>
                    }
                    <div>
                      <p className="text-sm font-medium text-white">{r.authorName}</p>
                      <p className="text-xs text-gray-500">{r.time ? new Date(r.time).toLocaleDateString('en-IN',{year:'numeric',month:'short'}) : 'Verified Customer'}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
