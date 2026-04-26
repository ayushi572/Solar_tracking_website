import { Link } from 'react-router-dom'
import { SunIcon } from '@heroicons/react/24/outline'

export default function Footer() {
  return (
    <footer className="bg-dark-800/60 border-t border-gray-800/60 mt-auto">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-solar-gradient flex items-center justify-center shadow-glow">
                <SunIcon className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">Solar<span className="gradient-text">Co</span></span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              India's trusted solar energy partner. Empowering homes and businesses with clean, affordable solar power since 2014.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-gray-500">
              <span>📞 +91 98765 43210</span>
              <span>✉️ info@solarco.com</span>
              <span>📍 Nagpur, Maharashtra</span>
            </div>
          </div>
          {[
            { title: 'Company', items: [{ to: '/about', l: 'About Us' }, { to: '/services', l: 'Services' }, { to: '/projects', l: 'Projects' }, { to: '/contact', l: 'Contact' }] },
            { title: 'Trust',   items: [{ to: '/certificates', l: 'Certificates' }, { to: '/reviews', l: 'Reviews' }, { to: '/projects', l: 'Case Studies' }] },
          ].map(({ title, items }) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {items.map(({ to, l }) => (
                  <li key={l}><Link to={to} className="text-gray-400 hover:text-solar-400 text-sm transition-colors duration-200">{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} SolarCo. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-solar-500 animate-pulse" />MNRE Certified</span>
            <span>ISO 9001:2015</span>
            <Link to="/admin/login" className="hover:text-gray-400 transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
