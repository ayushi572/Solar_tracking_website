import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SunIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function Login() {
  const [form, setForm]       = useState({ email:'', password:'' })
  const [show, setShow]       = useState(false)
  const [loading, setLoading] = useState(false)
  const { login }  = useAuth()
  const navigate   = useNavigate()

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true)
    try {
      await login(form.email, form.password)
      toast.success('Welcome back!'); navigate('/admin')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-hero-pattern flex items-center justify-center p-4">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-solar-700/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-solar-500/5 rounded-full blur-2xl" />
      </div>
      <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }} className="relative w-full max-w-md">
        <div className="card p-8 border-solar-800/30 shadow-solar">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-solar-gradient flex items-center justify-center shadow-solar-lg mx-auto mb-4">
              <SunIcon className="w-7 h-7 text-white" />
            </div>
            <h1 className="font-display font-bold text-2xl text-white">Admin Login</h1>
            <p className="text-gray-400 text-sm mt-1">SolarCo Management Panel</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Email Address</label>
              <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email:e.target.value }))}
                placeholder="admin@solarco.com" className="input-field" required />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Password</label>
              <div className="relative">
                <input type={show?'text':'password'} value={form.password} onChange={e => setForm(p => ({ ...p, password:e.target.value }))}
                  placeholder="••••••••" className="input-field pr-12" required />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                  {show ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 disabled:opacity-60">
              {loading ? <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</> : 'Sign In to Dashboard'}
            </button>
          </form>
          <p className="text-center text-xs text-gray-600 mt-6">Protected admin area. Unauthorized access is prohibited.</p>
        </div>
      </motion.div>
    </div>
  )
}
