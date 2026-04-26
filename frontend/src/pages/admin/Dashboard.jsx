import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { UsersIcon, FolderIcon, DocumentTextIcon, ChatBubbleLeftRightIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline'
import { adminAPI } from '../../services/api'

const STATUS_COLORS = {
  new:'bg-blue-900/40 text-blue-300', contacted:'bg-amber-900/40 text-amber-300',
  converted:'bg-solar-900/40 text-solar-400', closed:'bg-gray-800 text-gray-400',
}

export default function Dashboard() {
  const [stats, setStats]     = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminAPI.getStats().then(r => setStats(r.data.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  const cards = stats ? [
    { title:'Total Leads',  value:stats.totalLeads,       icon:<UsersIcon className="w-5 h-5" />,               sub:`${stats.newLeads} new`,      link:'/admin/leads',        color:'from-blue-600/20 to-blue-900/10 border-blue-700/30' },
    { title:'Projects',     value:stats.totalProjects,    icon:<FolderIcon className="w-5 h-5" />,              sub:'Active',                     link:'/admin/projects',     color:'from-solar-700/20 to-solar-900/10 border-solar-800/30' },
    { title:'Certificates', value:stats.totalCertificates,icon:<DocumentTextIcon className="w-5 h-5" />,        sub:'Published',                  link:'/admin/certificates', color:'from-amber-700/20 to-amber-900/10 border-amber-800/30' },
    { title:'Avg Rating',   value:stats.avgRating+'★',    icon:<ChatBubbleLeftRightIcon className="w-5 h-5" />, sub:`${stats.totalReviews} reviews`,link:'/admin/reviews',     color:'from-purple-700/20 to-purple-900/10 border-purple-800/30' },
  ] : []

  if (loading) return (
    <div className="space-y-6">
      <div className="h-8 w-48 bg-dark-700/50 rounded-xl animate-pulse" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{[...Array(4)].map((_,i) => <div key={i} className="card h-28 animate-pulse bg-dark-700/50" />)}</div>
    </div>
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Welcome back! Here's your overview.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map(({ title, value, icon, sub, link, color }, i) => (
          <motion.div key={title} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.1 }}>
            <Link to={link} className={`card bg-gradient-to-br ${color} p-5 block hover:-translate-y-1 transition-all duration-200`}>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-300">{icon}</div>
                <ArrowTrendingUpIcon className="w-4 h-4 text-gray-600" />
              </div>
              <p className="font-display font-bold text-2xl text-white">{value}</p>
              <p className="text-xs text-gray-400 mt-1">{title}</p>
              <p className="text-xs text-gray-600 mt-0.5">{sub}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-white">Recent Leads</h2>
            <Link to="/admin/leads" className="text-solar-400 text-sm hover:text-solar-300">View all →</Link>
          </div>
          <div className="space-y-3">
            {stats?.recentLeads?.length ? stats.recentLeads.map(lead => (
              <div key={lead._id} className="flex items-center gap-3 py-2 border-b border-gray-800/60 last:border-0">
                <div className="w-9 h-9 rounded-full bg-solar-900/40 flex items-center justify-center text-solar-300 font-bold text-sm flex-shrink-0">{lead.name?.[0]?.toUpperCase()}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{lead.name}</p>
                  <p className="text-xs text-gray-500 truncate">{lead.phone} · {lead.serviceType}</p>
                </div>
                <span className={`badge text-xs capitalize px-2 py-0.5 rounded-lg ${STATUS_COLORS[lead.status]}`}>{lead.status}</span>
              </div>
            )) : <p className="text-gray-500 text-sm">No leads yet</p>}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-display font-semibold text-white mb-5">Leads by Source</h2>
          <div className="space-y-3">
            {stats?.leadsBySource?.map(({ _id, count }) => {
              const pct = Math.round(count / (stats.totalLeads||1) * 100)
              return (
                <div key={_id}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-300 capitalize">{(_id||'unknown').replace('_',' ')}</span>
                    <span className="text-gray-500">{count} ({pct}%)</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <motion.div initial={{ width:0 }} animate={{ width:`${pct}%` }} transition={{ duration:0.8 }} className="h-full bg-solar-500 rounded-full" />
                  </div>
                </div>
              )
            })}
            {!stats?.leadsBySource?.length && <p className="text-gray-500 text-sm">No data yet</p>}
          </div>
          <div className="mt-6 border-t border-gray-800 pt-5">
            <h3 className="font-display font-semibold text-white text-sm mb-3">By Status</h3>
            <div className="flex flex-wrap gap-2">
              {stats?.leadsByStatus?.map(({ _id, count }) => (
                <div key={_id} className={`badge capitalize ${STATUS_COLORS[_id]||'bg-gray-800 text-gray-400'}`}>{_id}: {count}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-display font-semibold text-white mb-5">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { to:'/admin/leads',        icon:'👤', label:'Add Lead' },
            { to:'/admin/projects',     icon:'🏗️', label:'Add Project' },
            { to:'/admin/certificates', icon:'📜', label:'Add Certificate' },
            { to:'/admin/content',      icon:'✏️', label:'Edit Content' },
          ].map(({ to, icon, label }) => (
            <Link key={label} to={to} className="card p-4 text-center hover:border-solar-700/50 hover:-translate-y-0.5 transition-all duration-200 group">
              <div className="text-2xl mb-2">{icon}</div>
              <p className="text-xs text-gray-300 group-hover:text-white transition-colors">{label}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
