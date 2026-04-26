import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import PublicLayout from './components/layout/PublicLayout'
import AdminLayout from './components/layout/AdminLayout'
import Home         from './pages/Home'
import About        from './pages/About'
import Services     from './pages/Services'
import Projects     from './pages/Projects'
import Certificates from './pages/Certificates'
import ReviewsPage  from './pages/ReviewsPage'
import Contact      from './pages/Contact'
import Login        from './pages/admin/Login'
import Dashboard    from './pages/admin/Dashboard'
import AdminLeads       from './pages/admin/AdminLeads'
import AdminProjects    from './pages/admin/AdminProjects'
import AdminCertificates from './pages/admin/AdminCertificates'
import AdminReviews     from './pages/admin/AdminReviews'
import AdminContent     from './pages/admin/AdminContent'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-solar-500/30 border-t-solar-500 rounded-full animate-spin" />
    </div>
  )
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/"             element={<Home />} />
        <Route path="/about"        element={<About />} />
        <Route path="/services"     element={<Services />} />
        <Route path="/projects"     element={<Projects />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/reviews"      element={<ReviewsPage />} />
        <Route path="/contact"      element={<Contact />} />
      </Route>
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route index                   element={<Dashboard />} />
        <Route path="leads"            element={<AdminLeads />} />
        <Route path="projects"         element={<AdminProjects />} />
        <Route path="certificates"     element={<AdminCertificates />} />
        <Route path="reviews"          element={<AdminReviews />} />
        <Route path="content"          element={<AdminContent />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
