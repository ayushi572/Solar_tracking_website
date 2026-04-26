import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckIcon, PencilIcon } from '@heroicons/react/24/outline'
import { adminAPI } from '../../services/api'
import toast from 'react-hot-toast'

const SECTIONS = {
  hero: {
    label: '🚀 Hero Section',
    fields: [
      { key: 'hero_title',    label: 'Hero Title',       type: 'text' },
      { key: 'hero_subtitle', label: 'Hero Subtitle',    type: 'textarea' },
      { key: 'hero_cta',      label: 'CTA Button Text',  type: 'text' },
    ],
  },
  about: {
    label: '🏢 About Section',
    fields: [
      { key: 'about_title',       label: 'About Title',       type: 'text' },
      { key: 'about_description', label: 'About Description', type: 'textarea' },
    ],
  },
  stats: {
    label: '📊 Stats Numbers',
    fields: [
      { key: 'stats_installations', label: 'Installations Count', type: 'text', placeholder: '2500+' },
      { key: 'stats_capacity',      label: 'Capacity Installed',  type: 'text', placeholder: '50 MW' },
      { key: 'stats_clients',       label: 'Happy Clients',       type: 'text', placeholder: '2000+' },
      { key: 'stats_years',         label: 'Years Experience',    type: 'text', placeholder: '10+' },
    ],
  },
  contact: {
    label: '📞 Contact Details',
    fields: [
      { key: 'phone',           label: 'Phone Number',   type: 'text' },
      { key: 'email',           label: 'Email Address',  type: 'text' },
      { key: 'address',         label: 'Office Address', type: 'textarea' },
      { key: 'whatsapp_number', label: 'WhatsApp (with country code)', type: 'text', placeholder: '+919876543210' },
    ],
  },
}

function SectionCard({ sectionKey, section, values, onChange, onSave, saving }) {
  const [open, setOpen] = useState(true)
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-white/2 transition-colors text-left">
        <h2 className="font-display font-semibold text-white">{section.label}</h2>
        <span className="text-gray-500 text-xl">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="px-6 pb-6 space-y-4 border-t border-gray-800/60 pt-5">
          {section.fields.map(({ key, label, type, placeholder }) => (
            <div key={key}>
              <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
              {type === 'textarea'
                ? <textarea value={values[key] || ''} onChange={e => onChange(key, e.target.value)} rows={3} placeholder={placeholder} className="input-field resize-none" />
                : <input value={values[key] || ''} onChange={e => onChange(key, e.target.value)} placeholder={placeholder} className="input-field" />
              }
            </div>
          ))}
          <button onClick={() => onSave(sectionKey)} disabled={saving === sectionKey}
            className="btn-primary text-sm py-2.5 gap-2 disabled:opacity-60">
            {saving === sectionKey
              ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>
              : <><CheckIcon className="w-4 h-4" />Save {section.label.split(' ').slice(1).join(' ')}</>
            }
          </button>
        </div>
      )}
    </motion.div>
  )
}

export default function AdminContent() {
  const [values, setValues]   = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(null)

  useEffect(() => {
    adminAPI.getContent()
      .then(res => setValues(res.data.data || {}))
      .catch(() => toast.error('Failed to load content'))
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (key, value) => setValues(prev => ({ ...prev, [key]: value }))

  const handleSave = async (sectionKey) => {
    const section = SECTIONS[sectionKey]
    const payload = {}
    section.fields.forEach(({ key }) => { if (values[key] !== undefined) payload[key] = values[key] })
    setSaving(sectionKey)
    try {
      await adminAPI.updateContent(payload)
      toast.success(`${section.label.split(' ').slice(1).join(' ')} saved!`)
    } catch { toast.error('Save failed') }
    finally { setSaving(null) }
  }

  if (loading) return (
    <div className="space-y-4">
      {[...Array(4)].map((_, i) => <div key={i} className="card h-48 animate-pulse bg-dark-700/50" />)}
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Website Content</h1>
        <p className="text-gray-400 text-sm mt-1">Edit text and contact info shown on your website.</p>
      </div>
      <div className="bg-solar-900/20 border border-solar-800/40 rounded-xl p-4 flex items-start gap-3">
        <PencilIcon className="w-5 h-5 text-solar-400 flex-shrink-0 mt-0.5" />
        <p className="text-solar-200 text-sm">Changes apply live. Save each section independently.</p>
      </div>
      {Object.entries(SECTIONS).map(([key, section]) => (
        <SectionCard key={key} sectionKey={key} section={section} values={values} onChange={handleChange} onSave={handleSave} saving={saving} />
      ))}
    </div>
  )
}
