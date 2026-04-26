import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PlusIcon, ArrowPathIcon, TrashIcon, XMarkIcon, CheckIcon, StarIcon } from '@heroicons/react/24/outline'
import { StarIcon as StarSolid } from '@heroicons/react/24/solid'
import { adminAPI } from '../../services/api'
import toast from 'react-hot-toast'

const EMPTY = { authorName:'', rating:5, text:'', isApproved:true, isFeatured:false }

function Modal({ review, onClose, onSave }) {
  const [form, setForm]   = useState(review ? { ...review } : EMPTY)
  const [saving, setSaving] = useState(false)
  const update = (k,v) => setForm(p=>({...p,[k]:v}))

  const submit = async e => {
    e.preventDefault(); if(!form.authorName) return toast.error('Author name required')
    setSaving(true)
    try {
      if(review?._id) await adminAPI.updateReview(review._id,form)
      else await adminAPI.createReview(form)
      toast.success(`Review ${review?'updated':'added'}!`); onSave()
    } catch { toast.error('Save failed') } finally { setSaving(false) }
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale:0.95 }} animate={{ scale:1 }} exit={{ scale:0.95 }} className="card w-full max-w-md" onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h2 className="font-display font-semibold text-white">{review?'Edit':'Add'} Review</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"><XMarkIcon className="w-5 h-5"/></button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          <div><label className="block text-sm text-gray-400 mb-1.5">Reviewer Name *</label><input value={form.authorName} onChange={e=>update('authorName',e.target.value)} className="input-field" placeholder="Rajesh Kumar" required /></div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Rating</label>
            <div className="flex gap-2">
              {[1,2,3,4,5].map(s => (
                <button key={s} type="button" onClick={()=>update('rating',s)} className={`p-1 transition-transform hover:scale-110 ${s<=form.rating?'text-amber-400':'text-gray-600'}`}><StarSolid className="w-7 h-7"/></button>
              ))}
            </div>
          </div>
          <div><label className="block text-sm text-gray-400 mb-1.5">Review Text</label><textarea value={form.text} onChange={e=>update('text',e.target.value)} rows={4} className="input-field resize-none" placeholder="Customer review..." /></div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.isApproved} onChange={e=>update('isApproved',e.target.checked)} className="w-4 h-4 accent-solar-500"/><span className="text-sm text-gray-300">Approved</span></label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.isFeatured} onChange={e=>update('isFeatured',e.target.checked)} className="w-4 h-4 accent-amber-400"/><span className="text-sm text-gray-300">Featured</span></label>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center border border-gray-700 rounded-xl">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center disabled:opacity-60">{saving?<><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Saving...</>:'Save'}</button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function AdminReviews() {
  const [reviews, setReviews]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [modal, setModal]       = useState(null)
  const [page, setPage]         = useState(1)
  const [pagination, setPagination] = useState({})

  const fetchReviews = useCallback(async () => {
    setLoading(true)
    try { const res = await adminAPI.getAllReviews({ page, limit:15 }); setReviews(res.data.data); setPagination(res.data.pagination) }
    catch { toast.error('Failed to load') } finally { setLoading(false) }
  }, [page])

  useEffect(() => { fetchReviews() }, [fetchReviews])

  const toggle = async (r, field) => {
    try { await adminAPI.updateReview(r._id,{ [field]:!r[field] }); setReviews(p=>p.map(x=>x._id===r._id?{...x,[field]:!x[field]}:x)) }
    catch { toast.error('Update failed') }
  }

  const del = async id => {
    if(!confirm('Delete?')) return
    try { await adminAPI.deleteReview(id); setReviews(p=>p.filter(r=>r._id!==id)); toast.success('Deleted') }
    catch { toast.error('Failed') }
  }

  const refreshGoogle = async () => {
    setRefreshing(true)
    try { await adminAPI.refreshReviews(); toast.success('Google reviews refreshed!'); fetchReviews() }
    catch { toast.error('Refresh failed — check Google Places API key') } finally { setRefreshing(false) }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="font-display font-bold text-2xl text-white">Reviews</h1><p className="text-gray-400 text-sm mt-1">{pagination.total||0} total</p></div>
        <div className="flex gap-3">
          <button onClick={refreshGoogle} disabled={refreshing} className="btn-outline text-sm py-2 gap-2 disabled:opacity-60"><ArrowPathIcon className={`w-4 h-4 ${refreshing?'animate-spin':''}`}/>Sync Google</button>
          <button onClick={()=>setModal('new')} className="btn-primary text-sm gap-2"><PlusIcon className="w-4 h-4"/>Add Manual</button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                {['Reviewer','Rating','Review','Source','Featured','Approved','Actions'].map(h=>(
                  <th key={h} className="px-4 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider text-left whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {loading ? [...Array(8)].map((_,i)=>(
                <tr key={i}>{[...Array(7)].map((_,j)=><td key={j} className="px-4 py-4"><div className="h-4 bg-dark-700/60 rounded animate-pulse"/></td>)}</tr>
              )) : reviews.length===0 ? (
                <tr><td colSpan={7} className="px-5 py-12 text-center text-gray-500">No reviews yet</td></tr>
              ) : reviews.map(r => (
                <motion.tr key={r._id} initial={{ opacity:0 }} animate={{ opacity:1 }} className="hover:bg-dark-700/20 transition-colors group">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {r.authorPhoto ? <img src={r.authorPhoto} alt={r.authorName} className="w-8 h-8 rounded-full object-cover"/> : <div className="w-8 h-8 rounded-full bg-solar-900/40 flex items-center justify-center text-solar-300 text-xs font-bold">{r.authorName?.[0]}</div>}
                      <span className="text-white text-xs font-medium whitespace-nowrap">{r.authorName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><div className="flex gap-0.5">{[1,2,3,4,5].map(s=><StarSolid key={s} className={`w-3.5 h-3.5 ${s<=r.rating?'text-amber-400':'text-gray-700'}`}/>)}</div></td>
                  <td className="px-4 py-3 max-w-xs"><p className="text-gray-400 text-xs line-clamp-2">{r.text||'—'}</p></td>
                  <td className="px-4 py-3"><span className={`badge text-xs ${r.source==='google'?'bg-blue-900/30 text-blue-300 border-blue-700/30':'bg-gray-800 text-gray-400 border-gray-700'}`}>{r.source}</span></td>
                  <td className="px-4 py-3">
                    <button onClick={()=>toggle(r,'isFeatured')} className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all ${r.isFeatured?'bg-amber-900/40 border-amber-700/40 text-amber-400':'border-gray-700 text-gray-600 hover:text-amber-500'}`}><StarIcon className="w-3.5 h-3.5"/></button>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={()=>toggle(r,'isApproved')} className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all ${r.isApproved?'bg-solar-900/40 border-solar-700/40 text-solar-400':'border-gray-700 text-gray-600 hover:text-solar-400'}`}><CheckIcon className="w-3.5 h-3.5"/></button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={()=>setModal(r)} className="p-1.5 rounded-lg text-gray-500 hover:text-solar-400 hover:bg-solar-900/10 transition-colors"><PlusIcon className="w-3.5 h-3.5"/></button>
                      <button onClick={()=>del(r._id)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-900/10 transition-colors"><TrashIcon className="w-3.5 h-3.5"/></button>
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
              <button disabled={page<=1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1.5 text-xs rounded-lg border border-gray-700 text-gray-400 hover:text-white disabled:opacity-40">Prev</button>
              <button disabled={page>=pagination.pages} onClick={()=>setPage(p=>p+1)} className="px-3 py-1.5 text-xs rounded-lg border border-gray-700 text-gray-400 hover:text-white disabled:opacity-40">Next</button>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {modal && <Modal review={modal==='new'?null:modal} onClose={()=>setModal(null)} onSave={()=>{setModal(null);fetchReviews()}} />}
      </AnimatePresence>
    </div>
  )
}
