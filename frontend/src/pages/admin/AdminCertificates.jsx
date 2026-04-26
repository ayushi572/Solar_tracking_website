import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PlusIcon, PencilIcon, TrashIcon, PhotoIcon, XMarkIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'
import { adminAPI } from '../../services/api'
import toast from 'react-hot-toast'

const EMPTY = { title:'', issuer:'', year:'', description:'', order:0, isActive:true }

function Modal({ cert, onClose, onSave }) {
  const [form, setForm]       = useState(cert ? { ...cert } : EMPTY)
  const [file, setFile]       = useState(null)
  const [preview, setPreview] = useState(cert?.imageUrl||null)
  const [saving, setSaving]   = useState(false)
  const fileRef               = useRef()
  const update = (k,v) => setForm(p=>({...p,[k]:v}))

  const handle = e => { const f=e.target.files[0]; if(!f) return; setFile(f); setPreview(URL.createObjectURL(f)) }

  const submit = async e => {
    e.preventDefault(); if(!form.title) return toast.error('Title required')
    setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k,v])=>fd.append(k,v))
      if(file) fd.append('image',file)
      if(cert?._id) await adminAPI.updateCert(cert._id,fd)
      else await adminAPI.createCert(fd)
      toast.success(`Certificate ${cert?'updated':'created'}!`); onSave()
    } catch { toast.error('Save failed') } finally { setSaving(false) }
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale:0.95 }} animate={{ scale:1 }} exit={{ scale:0.95 }} className="card w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h2 className="font-display font-semibold text-white">{cert?'Edit':'Add'} Certificate</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"><XMarkIcon className="w-5 h-5"/></button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Certificate Image</label>
            <div onClick={()=>fileRef.current.click()} className="relative h-40 rounded-xl border-2 border-dashed border-gray-700 hover:border-solar-600 cursor-pointer overflow-hidden flex items-center justify-center group transition-colors">
              {preview ? <img src={preview} className="w-full h-full object-contain p-3" alt="" /> : <div className="flex flex-col items-center gap-2 text-gray-500 group-hover:text-gray-400"><PhotoIcon className="w-10 h-10"/><span className="text-sm">Upload certificate image</span></div>}
              <input ref={fileRef} type="file" className="hidden" accept="image/*" onChange={handle} />
            </div>
          </div>
          <div><label className="block text-sm text-gray-400 mb-1.5">Title *</label><input value={form.title} onChange={e=>update('title',e.target.value)} className="input-field" placeholder="MNRE Approved Vendor" required /></div>
          <div><label className="block text-sm text-gray-400 mb-1.5">Issuing Authority</label><input value={form.issuer} onChange={e=>update('issuer',e.target.value)} className="input-field" placeholder="Ministry of New & Renewable Energy" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-gray-400 mb-1.5">Year</label><input value={form.year} onChange={e=>update('year',e.target.value)} className="input-field" placeholder="2024" /></div>
            <div><label className="block text-sm text-gray-400 mb-1.5">Order</label><input type="number" value={form.order} onChange={e=>update('order',e.target.value)} className="input-field" placeholder="0" /></div>
          </div>
          <div><label className="block text-sm text-gray-400 mb-1.5">Description</label><textarea value={form.description} onChange={e=>update('description',e.target.value)} rows={3} className="input-field resize-none" /></div>
          <div className="flex items-center gap-3"><input type="checkbox" id="act" checked={form.isActive} onChange={e=>update('isActive',e.target.checked)} className="w-4 h-4 accent-solar-500" /><label htmlFor="act" className="text-sm text-gray-300 cursor-pointer">Visible on website</label></div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center border border-gray-700 rounded-xl">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center disabled:opacity-60">{saving?<><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Saving...</>:'Save'}</button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function AdminCertificates() {
  const [certs, setCerts]     = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal]     = useState(null)
  const [page, setPage]       = useState(1)
  const [pagination, setPagination] = useState({})

  const fetchCerts = useCallback(async () => {
    setLoading(true)
    try { const res = await adminAPI.getAllCerts({ page, limit:12 }); setCerts(res.data.data); setPagination(res.data.pagination) }
    catch { toast.error('Failed to load') } finally { setLoading(false) }
  }, [page])

  useEffect(() => { fetchCerts() }, [fetchCerts])

  const del = async id => {
    if(!confirm('Delete?')) return
    try { await adminAPI.deleteCert(id); setCerts(p=>p.filter(c=>c._id!==id)); toast.success('Deleted') }
    catch { toast.error('Failed') }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display font-bold text-2xl text-white">Certificates</h1><p className="text-gray-400 text-sm mt-1">{pagination.total||0} total</p></div>
        <button onClick={()=>setModal('new')} className="btn-primary gap-2 text-sm"><PlusIcon className="w-4 h-4"/>Add Certificate</button>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{[...Array(6)].map((_,i)=><div key={i} className="card h-52 animate-pulse bg-dark-700/50"/>)}</div>
      ) : certs.length===0 ? (
        <div className="card p-16 text-center"><ShieldCheckIcon className="w-16 h-16 text-gray-700 mx-auto mb-4"/><p className="text-gray-400 mb-4">No certificates yet</p><button onClick={()=>setModal('new')} className="btn-primary mx-auto">Add First Certificate</button></div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((cert,i) => (
            <motion.div key={cert._id} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.05 }} className="card overflow-hidden group">
              <div className="h-36 bg-dark-700/50 flex items-center justify-center p-4 relative">
                {cert.imageUrl ? <img src={cert.imageUrl} alt={cert.title} className="max-h-full max-w-full object-contain" /> : <ShieldCheckIcon className="w-16 h-16 text-solar-700"/>}
                <span className={`absolute top-2 right-2 badge text-xs ${cert.isActive?'badge-green':'bg-gray-800 text-gray-500 border-gray-700'}`}>{cert.isActive?'Active':'Hidden'}</span>
              </div>
              <div className="p-4">
                <p className="text-xs text-solar-400 mb-1">{cert.year}</p>
                <h3 className="font-display font-semibold text-white text-sm mb-0.5 line-clamp-1">{cert.title}</h3>
                <p className="text-gray-500 text-xs mb-3 line-clamp-1">{cert.issuer}</p>
                <div className="flex gap-2">
                  <button onClick={()=>setModal(cert)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs border border-gray-700 text-gray-300 hover:text-white hover:border-solar-600 transition-all"><PencilIcon className="w-3.5 h-3.5"/>Edit</button>
                  <button onClick={()=>del(cert._id)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-900/10 border border-gray-700 transition-all"><TrashIcon className="w-3.5 h-3.5"/></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {pagination.pages>1 && (
        <div className="flex justify-center gap-2">
          <button disabled={page<=1} onClick={()=>setPage(p=>p-1)} className="px-4 py-2 text-sm rounded-xl border border-gray-700 text-gray-400 disabled:opacity-40">Prev</button>
          <span className="px-4 py-2 text-sm text-gray-400">Page {page}/{pagination.pages}</span>
          <button disabled={page>=pagination.pages} onClick={()=>setPage(p=>p+1)} className="px-4 py-2 text-sm rounded-xl border border-gray-700 text-gray-400 disabled:opacity-40">Next</button>
        </div>
      )}

      <AnimatePresence>
        {modal && <Modal cert={modal==='new'?null:modal} onClose={()=>setModal(null)} onSave={()=>{setModal(null);fetchCerts()}} />}
      </AnimatePresence>
    </div>
  )
}
