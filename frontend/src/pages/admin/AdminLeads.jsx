import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { MagnifyingGlassIcon, ArrowDownTrayIcon, TrashIcon, FunnelIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import { adminAPI } from '../../services/api'
import toast from 'react-hot-toast'

const STATUS_COLORS = {
  new:'bg-blue-900/40 text-blue-300 border-blue-700/30',
  contacted:'bg-amber-900/40 text-amber-300 border-amber-700/30',
  converted:'bg-solar-900/40 text-solar-400 border-solar-700/30',
  closed:'bg-gray-800 text-gray-400 border-gray-700',
}
const STATUS_OPTIONS = ['new','contacted','converted','closed']

export default function AdminLeads() {
  const [leads, setLeads]           = useState([])
  const [loading, setLoading]       = useState(true)
  const [search, setSearch]         = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage]             = useState(1)
  const [pagination, setPagination] = useState({})

  const fetchLeads = useCallback(async () => {
    setLoading(true)
    try {
      const params = { page, limit:15 }
      if (statusFilter) params.status = statusFilter
      const res = await adminAPI.getLeads(params)
      setLeads(res.data.data); setPagination(res.data.pagination)
    } catch { toast.error('Failed to load leads') }
    finally { setLoading(false) }
  }, [page, statusFilter])

  useEffect(() => { fetchLeads() }, [fetchLeads])

  const updateStatus = async (id, status) => {
    try {
      await adminAPI.updateLead(id, { status })
      setLeads(prev => prev.map(l => l._id===id ? { ...l, status } : l))
    } catch { toast.error('Update failed') }
  }

  const deleteLead = async id => {
    if (!confirm('Delete this lead?')) return
    try { await adminAPI.deleteLead(id); setLeads(prev => prev.filter(l => l._id!==id)); toast.success('Deleted') }
    catch { toast.error('Delete failed') }
  }

  const exportCSV = async () => {
    try {
      const res = await adminAPI.exportLeads()
      const url = URL.createObjectURL(res.data)
      const a = document.createElement('a'); a.href=url; a.download='leads.csv'; a.click()
      URL.revokeObjectURL(url); toast.success('CSV downloaded')
    } catch { toast.error('Export failed') }
  }

  const filtered = leads.filter(l => !search || l.name?.toLowerCase().includes(search.toLowerCase()) || l.phone?.includes(search) || l.email?.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="font-display font-bold text-2xl text-white">Leads</h1><p className="text-gray-400 text-sm mt-1">{pagination.total||0} total</p></div>
        <button onClick={exportCSV} className="btn-outline text-sm py-2 gap-2"><ArrowDownTrayIcon className="w-4 h-4" />Export CSV</button>
      </div>

      <div className="card p-4 flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, phone, email..." className="input-field pl-9 py-2 text-sm" />
        </div>
        <div className="relative">
          <FunnelIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }} className="input-field pl-9 py-2 text-sm pr-8 appearance-none">
            <option value="">All Status</option>
            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                {['Lead','Contact','Service','Source','Status','Actions'].map(h => (
                  <th key={h} className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider text-left whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {loading ? [...Array(8)].map((_,i) => (
                <tr key={i}>{[...Array(6)].map((_,j) => <td key={j} className="px-5 py-4"><div className="h-4 bg-dark-700/60 rounded animate-pulse" /></td>)}</tr>
              )) : filtered.length===0 ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-gray-500">No leads found</td></tr>
              ) : filtered.map((lead, i) => (
                <motion.tr key={lead._id} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:i*0.03 }} className="hover:bg-dark-700/30 transition-colors group">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-solar-900/40 flex items-center justify-center text-solar-300 font-bold text-xs flex-shrink-0">{lead.name?.[0]?.toUpperCase()}</div>
                      <div><p className="text-white font-medium">{lead.name}</p><p className="text-gray-500 text-xs">{lead.city||'—'}</p></div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <a href={`tel:${lead.phone}`} className="flex items-center gap-1 text-gray-300 hover:text-solar-400 text-xs mb-1"><PhoneIcon className="w-3.5 h-3.5" />{lead.phone}</a>
                    {lead.email && <a href={`mailto:${lead.email}`} className="flex items-center gap-1 text-gray-500 hover:text-solar-400 text-xs"><EnvelopeIcon className="w-3.5 h-3.5" />{lead.email}</a>}
                  </td>
                  <td className="px-5 py-4"><p className="text-gray-300 capitalize">{lead.serviceType}</p>{lead.monthlyBill && <p className="text-gray-500 text-xs">₹{lead.monthlyBill}/mo</p>}</td>
                  <td className="px-5 py-4"><span className="badge bg-dark-700/50 text-gray-400 border-gray-700/40 capitalize text-xs">{lead.source?.replace('_',' ')}</span></td>
                  <td className="px-5 py-4">
                    <select value={lead.status} onChange={e => updateStatus(lead._id, e.target.value)}
                      className={`text-xs border rounded-lg px-2 py-1.5 outline-none cursor-pointer bg-transparent font-medium ${STATUS_COLORS[lead.status]}`}>
                      {STATUS_OPTIONS.map(s => <option key={s} value={s} className="bg-dark-800 text-gray-200">{s}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a href={`https://wa.me/${lead.phone?.replace(/\D/g,'')}?text=${encodeURIComponent(`Hi ${lead.name}, this is SolarCo regarding your solar enquiry.`)}`}
                        target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg text-green-400 hover:bg-green-900/20 transition-colors" title="WhatsApp">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
                      </a>
                      <button onClick={() => deleteLead(lead._id)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-900/10 transition-colors"><TrashIcon className="w-4 h-4" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {pagination.pages>1 && (
          <div className="px-5 py-4 border-t border-gray-800 flex items-center justify-between">
            <p className="text-gray-500 text-xs">Page {pagination.page} of {pagination.pages}</p>
            <div className="flex gap-2">
              <button disabled={page<=1} onClick={() => setPage(p=>p-1)} className="px-3 py-1.5 text-xs rounded-lg border border-gray-700 text-gray-400 hover:text-white disabled:opacity-40">Prev</button>
              <button disabled={page>=pagination.pages} onClick={() => setPage(p=>p+1)} className="px-3 py-1.5 text-xs rounded-lg border border-gray-700 text-gray-400 hover:text-white disabled:opacity-40">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
