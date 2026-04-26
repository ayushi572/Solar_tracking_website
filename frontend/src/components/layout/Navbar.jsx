import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Bars3Icon, XMarkIcon, SunIcon } from '@heroicons/react/24/outline'

const links = [
  { to: '/',             label: 'Home' },
  { to: '/about',        label: 'About' },
  { to: '/services',     label: 'Services' },
  { to: '/projects',     label: 'Projects' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/reviews',      label: 'Reviews' },
  { to: '/contact',      label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => setOpen(false), [location])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-dark-900/95 backdrop-blur-xl border-b border-gray-800/60 shadow-lg' : 'bg-transparent'}`}>
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-solar-gradient flex items-center justify-center shadow-glow group-hover:shadow-solar transition-all duration-300">
              <SunIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-white">Solar<span className="gradient-text">Co</span></span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'}
                className={({ isActive }) => `px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-200 ${isActive ? 'text-solar-400 bg-solar-900/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                {label}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact" className="btn-primary text-sm py-2.5">Get Free Quote</Link>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            {open ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-dark-900/98 backdrop-blur-xl border-b border-gray-800 overflow-hidden">
            <div className="container-custom py-4 flex flex-col gap-1">
              {links.map(({ to, label }) => (
                <NavLink key={to} to={to} end={to === '/'}
                  className={({ isActive }) => `px-4 py-3 rounded-xl font-body font-medium transition-all ${isActive ? 'text-solar-400 bg-solar-900/30' : 'text-gray-300 hover:bg-white/5'}`}>
                  {label}
                </NavLink>
              ))}
              <Link to="/contact" className="btn-primary mt-3 justify-center">Get Free Quote</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
