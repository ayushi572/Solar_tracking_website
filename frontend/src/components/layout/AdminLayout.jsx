import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  HomeIcon, UsersIcon, FolderIcon, DocumentTextIcon,
  ChatBubbleLeftRightIcon, Cog6ToothIcon,
  Bars3Icon, SunIcon, ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline'

const navItems = [
  { to: '/admin',              icon: HomeIcon,                label: 'Dashboard',    end: true },
  { to: '/admin/leads',        icon: UsersIcon,               label: 'Leads' },
  { to: '/admin/projects',     icon: FolderIcon,              label: 'Projects' },
  { to: '/admin/certificates', icon: DocumentTextIcon,        label: 'Certificates' },
  { to: '/admin/reviews',      icon: ChatBubbleLeftRightIcon, label: 'Reviews' },
  { to: '/admin/content',      icon: Cog6ToothIcon,           label: 'Content' },
]

function Sidebar({ onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const handleLogout = () => { logout(); navigate('/admin/login') }

  return (
    <aside className="flex flex-col w-64 bg-dark-800/90 border-r border-gray-800 h-screen">
      <div className="flex items-center gap-2.5 px-6 py-5 border-b border-gray-800">
        <div className="w-8 h-8 rounded-lg bg-solar-gradient flex items-center justify-center shadow-glow">
          <SunIcon className="w-4 h-4 text-white" />
        </div>
        <span className="font-display font-bold text-white">Solar<span className="gradient-text">Co</span></span>
        <span className="ml-auto text-xs badge-green">Admin</span>
      </div>
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink key={to} to={to} end={end} onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium transition-all duration-200 ${
                isActive ? 'bg-solar-900/40 text-solar-400 border border-solar-800/40' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}>
            <Icon className="w-5 h-5" />{label}
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-gray-800">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-solar-700 flex items-center justify-center text-xs font-bold text-white">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-red-400 hover:bg-red-900/10 transition-colors">
          <ArrowRightOnRectangleIcon className="w-4 h-4" />Logout
        </button>
      </div>
    </aside>
  )
}

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-dark-900">
      <div className="hidden md:block sticky top-0 h-screen">
        <Sidebar />
      </div>
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 z-10">
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-gray-800 bg-dark-800/60">
          <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg text-gray-400 hover:text-white">
            <Bars3Icon className="w-5 h-5" />
          </button>
          <span className="font-display font-bold text-white">Admin Panel</span>
        </div>
        <main className="flex-1 p-4 md:p-8 overflow-y-auto"><Outlet /></main>
      </div>
    </div>
  )
}
