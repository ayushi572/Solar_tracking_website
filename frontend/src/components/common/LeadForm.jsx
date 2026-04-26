import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircleIcon } from '@heroicons/react/24/outline'
import { publicAPI } from '../../services/api'
import toast from 'react-hot-toast'

export default function LeadForm({ source = 'contact_form', compact = false, className = '' }) {
  const [form, setForm]         = useState({ name: '', phone: '', email: '', city: '', serviceType: 'residential', message: '', monthlyBill: '' })
  const [loading, setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))
  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.phone) return toast.error('Name and phone are required')
    setLoading(true)
    try {
      await publicAPI.submitLead({ ...form, source })
      setSubmitted(true)
      toast.success('Request submitted! We will contact you soon.')
    } catch { toast.error('Something went wrong. Please try again.') }
    finally { setLoading(false) }
  }
  if (submitted) return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      className={'card p-8 flex flex-col items-center justify-center text-center gap-4 min-h-48 ' + className}
    >
      <CheckCircleIcon className="w-16 h-16 text-solar-400" />
      <h3 className="font-display font-bold text-xl text-white">Request Received!</h3>
      <p className="text-gray-400">Our solar expert will contact you within 24 hours.</p>
      <button onClick={() => setSubmitted(false)} className="btn-outline text-sm py-2">Submit Another</button>
    </motion.div>
  )
  return (
    <form onSubmit={handleSubmit} className={'space-y-4 ' + className}>
      <div className={'grid gap-4 ' + (compact ? 'grid-cols-1' : 'sm:grid-cols-2')}>
        <div><label className="block text-sm text-gray-400 mb-1.5">Full Name *</label><input name="name" value={form.name} onChange={handleChange} placeholder="Rajesh Kumar" className="input-field" required /></div>
        <div><label className="block text-sm text-gray-400 mb-1.5">Phone Number *</label><input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className="input-field" required /></div>
        <div><label className="block text-sm text-gray-400 mb-1.5">Email Address</label><input name="email" value={form.email} onChange={handleChange} type="email" placeholder="email@example.com" className="input-field" /></div>
        <div><label className="block text-sm text-gray-400 mb-1.5">City</label><input name="city" value={form.city} onChange={handleChange} placeholder="Nagpur" className="input-field" /></div>
        <div><label className="block text-sm text-gray-400 mb-1.5">Service Type</label>
          <select name="serviceType" value={form.serviceType} onChange={handleChange} className="input-field">
            <option value="residential">Residential Solar</option>
            <option value="commercial">Commercial Solar</option>
            <option value="industrial">Industrial Solar</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div><label className="block text-sm text-gray-400 mb-1.5">Monthly Electricity Bill (₹)</label><input name="monthlyBill" value={form.monthlyBill} onChange={handleChange} type="number" placeholder="3000" className="input-field" /></div>
      </div>
      {!compact && <div><label className="block text-sm text-gray-400 mb-1.5">Message</label><textarea name="message" value={form.message} onChange={handleChange} rows={3} placeholder="Tell us about your requirements..." className="input-field resize-none" /></div>}
      <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-4 disabled:opacity-60">
        {loading ? <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</> : '🌞 Get Free Solar Consultation'}
      </button>
      <p className="text-xs text-gray-500 text-center">✅ Free consultation • No obligation • 100% confidential</p>
    </form>
  )
}
