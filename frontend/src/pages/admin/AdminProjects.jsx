import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PlusIcon, PencilIcon, TrashIcon, PhotoIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { adminAPI } from '../../services/api'
import toast from 'react-hot-toast'

const EMPTY = { title:'', location:'', capacity:'', type:'residential', description:'', savings:'', featured:false }

function ImgPick({ label, name, current, onFile }) {
  const [prev, setPrev] = useState(current||null)
  const ref = useRef()
  const handle = e => { const f=e.target.files[0]; if(!f) return; setPrev(URL.createObjectURL(f)); onFile(name,f) }
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
      <div onClick={() => ref.current.click()} className="relative h-32 rounded-xl border-2 border-dashed border-gray-700 hover:border-solar-600 cursor-pointer overflow-hidden flex items-center justify-center group transition-colors">
        {prev ? <img src={prev} className="w-full h-full object-cover" alt="" /> : <div className="flex flex-col items-center gap-2 text-gray-500 group-hover:text-gray-400"><PhotoIcon className="w-8 h-8" /><span className="text-xs">Click to upload</span></div>}
        <input ref={ref} type="file" className="hidden" accept="image/*" onChange={handle} />
        {prev && <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><span className="text-white text-xs">Change</span></div>}
      </div>
    </div>
  )
}

function Modal({ project, onClose, onSave }) {
  const [form, setForm]     = useState(project ? { ...project } : EMPTY)
  const [files, setFiles]   = useState({})
  const [saving, setSaving] = useState(false)
  const update = (k,v) => setForm(p => ({ ...p, [k]:v }))

  const submit = async e => {
    e.preventDefault(); if(!form.title) return toast.error('Title required')
    setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k,v]) => { if(v!==undefined&&v!==null) fd.append(k,v) })
      Object.entries(files).forEach(([k,v]) => fd.append(k,v))
      if(project?._id) await adminAPI.updateProject(project._id,fd)
      else await adminAPI.createProject(fd)
      toast.success(`Project ${project?'updated':'created'}!`); onSave()
    } catch { toast.error('Save failed') } finally { setSaving(false) }
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale:0.95 }} animate={{ scale:1 }} exit={{ scale:0.95 }} className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h2 className="font-display font-semibold text-white">{project?'Edit':'New'} Project</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"><XMarkIcon className="w-5 h-5" /></button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2"><label className="block text-sm text-gray-400 mb-1.5">Title *</label><input value={form.title} onChange={e=>update('title',e.target.value)} className="input-field" placeholder="Sharma Residence – 5kW" required /></div>
            <div><label className="block text-sm text-gray-400 mb-1.5">Location</label><input value={form.location} onChange={e=>update('location',e.target.value)} className="input-field" placeholder="Nagpur" /></div>
            <div><label className="block text-sm text-gray-400 mb-1.5">Capacity</label><input value={form.capacity} onChange={e=>update('capacity',e.target.value)} className="input-field" placeholder="5 kW" /></div>
            <div><label className="block text-sm text-gray-400 mb-1.5">Type</label><select value={form.type} onChange={e=>update('type',e.target.value)} className="input-field"><option value="residential">Residential</option><option value="commercial">Commercial</option><option value="industrial">Industrial</option></select></div>
            <div><label className="block text-sm text-gray-400 mb-1.5">Annual Savings</label><input value={form.savings} onChange={e=>update('savings',e.target.value)} className="input-field" placeholder="₹49,200/yr" /></div>
            <div className="sm:col-span-2"><label className="block text-sm text-gray-400 mb-1.5">Description</label><textarea value={form.description} onChange={e=>update('description',e.target.value)} rows={3} className="input-field resize-none" /></div>
            <div className="sm:col-span-2 flex items-center gap-3"><input type="checkbox" id="feat" checked={form.featured} onChange={e=>update('featured',e.target.checked)} className="w-4 h-4 accent-solar-500" /><label htmlFor="feat" className="text-sm text-gray-300 cursor-pointer">Featured Project</label></div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            <ImgPick label="Main Image" name="mainImage" current={form.mainImageUrl} onFile={(n,f)=>setFiles(p=>({...p,[n]:f}))} />
            <ImgPick label="Before" name="beforeImage" current={form.beforeImageUrl} onFile={(n,f)=>setFiles(p=>({...p,[n]:f}))} />
            <ImgPick label="After" name="afterImage" current={form.afterImageUrl} onFile={(n,f)=>setFiles(p=>({...p,[n]:f}))} />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center border border-gray-700 rounded-xl">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center disabled:opacity-60">{saving?<><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Saving...</>:'Save Project'}</button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function AdminProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading]   = useState(true)
  const [modal, setModal]       = useState(null)
  const [page, setPage]         = useState(1)
  const [pagination, setPagination] = useState({})

  const fetchProjects = useCallback(async () => {
    setLoading(true)
    try { const res = await adminAPI.getAllProjects({ page, limit:12 }); setProjects(res.data.data); setPagination(res.data.pagination) }
    catch { toast.error('Failed to load') } finally { setLoading(false) }
  }, [page])

  useEffect(() => { fetchProjects() }, [fetchProjects])

  const del = async id => {
    if(!confirm('Delete?')) return
    try { await adminAPI.deleteProject(id); setProjects(p=>p.filter(x=>x._id!==id)); toast.success('Deleted') }
    catch { toast.error('Failed') }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display font-bold text-2xl text-white">Projects</h1><p className="text-gray-400 text-sm mt-1">{pagination.total||0} total</p></div>
        <button onClick={() => setModal('new')} className="btn-primary gap-2 text-sm"><PlusIcon className="w-4 h-4" />Add Project</button>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{[...Array(6)].map((_,i)=><div key={i} className="card h-52 animate-pulse bg-dark-700/50"/>)}</div>
      ) : projects.length===0 ? (
        <div className="card p-16 text-center"><div className="text-5xl mb-4">🏗️</div><p className="text-gray-400 mb-4">No projects yet</p><button onClick={()=>setModal('new')} className="btn-primary mx-auto">Add First Project</button></div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p,i) => (
            <motion.div key={p._id} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.05 }} className="card overflow-hidden group">
              <div className="h-40 bg-dark-700/60 relative overflow-hidden flex items-center justify-center">
                {p.mainImageUrl ? <img src={p.mainImageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> : <div className="text-5xl">{p.type==='residential'?'🏠':p.type==='commercial'?'🏢':'🏭'}</div>}
                {p.featured && <span className="absolute top-2 left-2 badge-green text-xs">⭐ Featured</span>}
              </div>
              <div className="p-4">
                <h3 className="font-display font-semibold text-white text-sm mb-1 line-clamp-1">{p.title}</h3>
                <p className="text-gray-500 text-xs mb-3">{p.location} · {p.capacity}</p>
                <div className="flex gap-2">
                  <button onClick={()=>setModal(p)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs border border-gray-700 text-gray-300 hover:text-white hover:border-solar-600 transition-all"><PencilIcon className="w-3.5 h-3.5"/>Edit</button>
                  <button onClick={()=>del(p._id)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-900/10 border border-gray-700 transition-all"><TrashIcon className="w-3.5 h-3.5"/></button>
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
        {modal && <Modal project={modal==='new'?null:modal} onClose={()=>setModal(null)} onSave={()=>{setModal(null);fetchProjects()}} />}
      </AnimatePresence>
    </div>
  )
}
