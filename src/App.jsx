import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation, Outlet } from 'react-router-dom'
import { useThemeStore } from './store/themeStore'
import { useAuthStore } from './store/authStore'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'
import AuthLayout from './layouts/AuthLayout'

// Páginas Temporales / Placeholders para evitar errores
const HomePage = React.lazy(() => import('./pages/public/HomePage'))
const BlogPage = React.lazy(() => import('./pages/public/BlogPage'))
const ConsultancyPage = React.lazy(() => import('./pages/public/ConsultancyPage'))
const LoginPage = React.lazy(() => import('./pages/auth/LoginPage'))
const RegisterPage = React.lazy(() => import('./pages/auth/RegisterPage'))

// Páginas de Cursos (LMS)
const CourseCatalogPage = React.lazy(() => import('./pages/courses/CourseCatalogPage'))
const CourseDetailPage = React.lazy(() => import('./pages/courses/CourseDetailPage'))

// Páginas Dashboard Estudiante
const StudentDashboard = React.lazy(() => import('./pages/dashboard/student/StudentDashboard'))

// Páginas Enterprise & CRM
const EnterpriseDashboard = React.lazy(() => import('./pages/dashboard/enterprise/EnterpriseDashboard'))
const EnterpriseProjects = React.lazy(() => import('./pages/dashboard/enterprise/EnterpriseProjects'))
const EnterpriseTickets = React.lazy(() => import('./pages/dashboard/enterprise/EnterpriseTickets'))
const CrmDashboard = React.lazy(() => import('./pages/dashboard/crm/CrmDashboard'))

// Páginas Admin
const AdminDashboard = React.lazy(() => import('./pages/dashboard/admin/AdminDashboard'))

// Placeholder genérico para páginas en desarrollo
const ComingSoon = ({ title }) => (
  <div className="empty-state">
    <div className="empty-state-icon">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
    </div>
    <h2 className="empty-state-title">{title}</h2>
    <p className="empty-state-text">Esta página está en construcción. Pronto estará disponible con todas sus funcionalidades.</p>
  </div>
)

// Wrapper para scroll to top en cambio de ruta
const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// Protected Route Guard
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuthStore()
  
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />
  }
  return children
}

export default function App() {
  const { theme } = useThemeStore()

  // Sincronizar tema con document attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <React.Suspense fallback={<div className="empty-state"><div className="skeleton-avatar"></div></div>}>
        <Routes>
          {/* Rutas Públicas */}
          <Route element={<PublicLayout><Outlet /></PublicLayout>}>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses" element={<CourseCatalogPage />} />
            <Route path="/courses/:slug" element={<CourseDetailPage />} />
            <Route path="/consultancy" element={<ConsultancyPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/pricing" element={<ComingSoon title="Planes y Precios" />} />
            <Route path="/about" element={<ComingSoon title="Sobre Nosotros" />} />
            <Route path="/contact" element={<ComingSoon title="Contacto" />} />
          </Route>

          {/* Rutas de Autenticación */}
          <Route element={<AuthLayout title="Iniciar Sesión" subtitle="Bienvenido de nuevo a Aprende-Code"><Outlet /></AuthLayout>}>
            <Route path="/login" element={<LoginPage />} />
          </Route>
          <Route element={<AuthLayout title="Crear Cuenta" subtitle="Únete a la academia del futuro"><Outlet /></AuthLayout>}>
            <Route path="/register" element={<RegisterPage />} />
          </Route>
          <Route element={<AuthLayout title="Recuperar Contraseña" subtitle="Te enviaremos instrucciones a tu correo"><Outlet /></AuthLayout>}>
            <Route path="/forgot-password" element={<ComingSoon title="Recuperar Contraseña" />} />
          </Route>

          {/* Rutas Protegidas - Student */}
          <Route element={<ProtectedRoute allowedRoles={['student']}><DashboardLayout><Outlet /></DashboardLayout></ProtectedRoute>}>
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/dashboard/courses" element={<ComingSoon title="Mis Cursos" />} />
            <Route path="/dashboard/certifications" element={<ComingSoon title="Mis Certificaciones" />} />
            <Route path="/dashboard/mentorship" element={<ComingSoon title="Mis Mentorías" />} />
            <Route path="/dashboard/forum" element={<ComingSoon title="Foro Comunitario" />} />
            <Route path="/dashboard/subscription" element={<ComingSoon title="Mi Suscripción" />} />
            <Route path="/dashboard/profile" element={<ComingSoon title="Mi Perfil" />} />
          </Route>

          {/* Rutas Protegidas - Enterprise */}
          <Route element={<ProtectedRoute allowedRoles={['enterprise']}><DashboardLayout><Outlet /></DashboardLayout></ProtectedRoute>}>
            <Route path="/enterprise" element={<EnterpriseDashboard />} />
            <Route path="/enterprise/projects" element={<EnterpriseProjects />} />
            <Route path="/enterprise/tickets" element={<EnterpriseTickets />} />
            <Route path="/enterprise/contracts" element={<ComingSoon title="Contratos" />} />
            <Route path="/enterprise/invoices" element={<ComingSoon title="Facturas" />} />
            <Route path="/enterprise/team" element={<ComingSoon title="Equipo" />} />
          </Route>

          {/* Rutas Protegidas - Admin / CRM */}
          <Route element={<ProtectedRoute allowedRoles={['admin', 'crm']}><DashboardLayout><Outlet /></DashboardLayout></ProtectedRoute>}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/crm/leads" element={<CrmDashboard />} />
          </Route>

          {/* Not Found */}
          <Route path="*" element={
            <div style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <ComingSoon title="Página no encontrada (404)" />
            </div>
          } />
        </Routes>
      </React.Suspense>
    </BrowserRouter>
  )
}
