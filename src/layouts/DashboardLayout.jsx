import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  Menu, X, Search, Bell, Sun, Moon, LogOut, 
  Settings, User, GraduationCap, LayoutDashboard, 
  BookOpen, Video, FileText, CheckCircle, 
  MessageSquare, CreditCard, ChevronRight, Briefcase, 
  Ticket, FileSpreadsheet, Users
} from 'lucide-react'
import { useThemeStore } from '../store/themeStore'
import { useAuthStore } from '../store/authStore'
import { useUIStore } from '../store/uiStore'

export default function DashboardLayout({ children }) {
  const { theme, toggleTheme } = useThemeStore()
  const { user, logout } = useAuthStore()
  const { sidebarOpen, sidebarMobileOpen, toggleSidebar, toggleMobileSidebar, closeMobileSidebar } = useUIStore()
  const location = useLocation()
  const navigate = useNavigate()
  
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  // Close mobile sidebar on route change
  useEffect(() => {
    closeMobileSidebar()
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  // Define nav links based on role
  let navGroups = []
  
  if (user?.role === 'student') {
    navGroups = [
      {
        title: 'Aprendizaje',
        links: [
          { path: '/dashboard', label: 'Mi Panel', icon: <LayoutDashboard size={20} /> },
          { path: '/dashboard/courses', label: 'Mis Cursos', icon: <BookOpen size={20} /> },
          { path: '/courses', label: 'Catálogo', icon: <Search size={20} /> },
          { path: '/dashboard/certifications', label: 'Certificaciones', icon: <CheckCircle size={20} /> },
        ]
      },
      {
        title: 'Interacción',
        links: [
          { path: '/dashboard/mentorship', label: 'Mentorías', icon: <Video size={20} /> },
          { path: '/dashboard/forum', label: 'Foro de Comunidad', icon: <MessageSquare size={20} /> },
        ]
      },
      {
        title: 'Cuenta',
        links: [
          { path: '/dashboard/subscription', label: 'Suscripción', icon: <CreditCard size={20} /> },
          { path: '/dashboard/profile', label: 'Mi Perfil', icon: <User size={20} /> },
        ]
      }
    ]
  } else if (user?.role === 'enterprise') {
    navGroups = [
      {
        title: 'Consultoría',
        links: [
          { path: '/enterprise', label: 'Panel de Empresa', icon: <LayoutDashboard size={20} /> },
          { path: '/enterprise/projects', label: 'Proyectos', icon: <Briefcase size={20} /> },
          { path: '/enterprise/tickets', label: 'Soporte', icon: <Ticket size={20} /> },
          { path: '/enterprise/contracts', label: 'Contratos', icon: <FileText size={20} /> },
        ]
      },
      {
        title: 'Administración',
        links: [
          { path: '/enterprise/invoices', label: 'Facturación', icon: <FileSpreadsheet size={20} /> },
          { path: '/enterprise/team', label: 'Equipo', icon: <Users size={20} /> },
        ]
      }
    ]
  } else if (user?.role === 'admin' || user?.role === 'crm') {
     navGroups = [
      {
        title: 'Administración',
        links: [
          { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { path: '/admin/courses', label: 'Gestión Cursos', icon: <BookOpen size={20} /> },
          { path: '/admin/users', label: 'Usuarios', icon: <Users size={20} /> },
        ]
      },
      {
        title: 'CRM B2B',
        links: [
          { path: '/crm/leads', label: 'Leads & Cotizaciones', icon: <FileText size={20} /> },
          { path: '/crm/clients', label: 'Clientes Enterprise', icon: <Briefcase size={20} /> },
        ]
      }
    ]
  }

  return (
    <div className={`dashboard-layout ${!sidebarOpen ? 'sidebar-collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarMobileOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <GraduationCap size={20} />
          </div>
          <span className="sidebar-logo-text">AprendeCode</span>
          <button 
            className="btn-icon btn-ghost hide-desktop" 
            style={{marginLeft: 'auto'}}
            onClick={closeMobileSidebar}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navGroups.map((group, idx) => (
            <div key={idx} className="sidebar-section">
              {sidebarOpen && <div className="sidebar-section-title">{group.title}</div>}
              {group.links.map(link => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className={`sidebar-link ${location.pathname === link.path || location.pathname.startsWith(link.path + '/') && link.path !== '/dashboard' && link.path !== '/enterprise' && link.path !== '/admin' ? 'active' : ''}`}
                  title={!sidebarOpen ? link.label : ''}
                >
                  <div className="sidebar-link-icon">{link.icon}</div>
                  {sidebarOpen && <span className="sidebar-link-text">{link.label}</span>}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link" title={!sidebarOpen ? 'Volver al portal' : ''}>
            <div className="sidebar-link-icon"><Globe size={20} /></div>
            {sidebarOpen && <span className="sidebar-link-text">Ir al portal</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarMobileOpen && <div className="mobile-overlay" onClick={closeMobileSidebar} />}

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Topbar */}
        <header className="topbar">
          <div className="topbar-left">
            <button className="btn-icon btn-ghost hide-mobile" onClick={toggleSidebar}>
              <Menu size={20} />
            </button>
            <button className="btn-icon btn-ghost hide-desktop" onClick={toggleMobileSidebar}>
              <Menu size={20} />
            </button>
            <div className="topbar-search hide-mobile">
              <Search size={18} className="input-icon" style={{left: 'var(--space-4)'}} />
              <input type="text" placeholder="Buscar cursos, lecciones..." className="input input-with-icon" style={{borderRadius: 'var(--radius-full)'}} />
            </div>
          </div>

          <div className="topbar-right">
            <button className="btn-icon btn-ghost" onClick={toggleTheme}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <div className="dropdown">
              <button 
                className="notif-bell"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                onBlur={() => setTimeout(() => setNotificationsOpen(false), 200)}
              >
                <Bell size={20} />
                <span className="notif-badge"></span>
              </button>
              
              {notificationsOpen && (
                <div className="dropdown-menu" style={{right: -10, width: 320, padding: 0}}>
                  <div style={{padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border)', fontWeight: 600}}>
                    Notificaciones
                  </div>
                  <div style={{maxHeight: 300, overflowY: 'auto'}}>
                    <div className="dropdown-item" style={{alignItems: 'flex-start', padding: 'var(--space-3)'}}>
                      <div style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--color-primary)', marginTop: 6, flexShrink: 0}}></div>
                      <div>
                        <div style={{fontWeight: 500, fontSize: 'var(--text-sm)'}}>Nueva lección disponible</div>
                        <div style={{color: 'var(--color-fg-muted)', fontSize: 'var(--text-xs)', marginTop: 2}}>Se agregó contenido a "No-Code con Bubble.io"</div>
                        <div style={{color: 'var(--color-fg-subtle)', fontSize: '10px', marginTop: 4}}>Hace 2 horas</div>
                      </div>
                    </div>
                  </div>
                  <Link to={user?.role === 'student' ? "/dashboard/notifications" : "#"} className="dropdown-item" style={{justifyContent: 'center', color: 'var(--color-primary)', borderTop: '1px solid var(--color-border)', padding: 'var(--space-2)'}}>
                    Ver todas
                  </Link>
                </div>
              )}
            </div>

            <div className="dropdown">
              <button 
                className="btn-ghost" 
                style={{display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-1) var(--space-2)', borderRadius: 'var(--radius-md)', border: 'none'}}
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                onBlur={() => setTimeout(() => setProfileDropdownOpen(false), 200)}
              >
                <div className="avatar avatar-sm">
                  {user?.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="hide-mobile" style={{textAlign: 'left'}}>
                  <div style={{fontWeight: 600, fontSize: 'var(--text-sm)', lineHeight: 1.2}}>{user?.name}</div>
                  <div style={{fontSize: '11px', color: 'var(--color-fg-muted)'}}>{user?.role === 'enterprise' ? user?.company : 'Estudiante Pro'}</div>
                </div>
                <ChevronDown size={16} className="hide-mobile" style={{color: 'var(--color-fg-muted)'}} />
              </button>
              
              {profileDropdownOpen && (
                <div className="dropdown-menu">
                  <div className="hide-desktop" style={{padding: 'var(--space-2) var(--space-3)', borderBottom: '1px solid var(--color-border)', marginBottom: 'var(--space-2)'}}>
                    <div style={{fontWeight: 600}}>{user?.name}</div>
                    <div style={{fontSize: 'var(--text-xs)', color: 'var(--color-fg-muted)'}}>{user?.email}</div>
                  </div>
                  <Link to={user?.role === 'student' ? "/dashboard/profile" : "#"} className="dropdown-item"><User size={16} /> Mi Perfil</Link>
                  <Link to="/settings" className="dropdown-item"><Settings size={16} /> Configuración</Link>
                  <div className="dropdown-separator"></div>
                  <button className="dropdown-item" onClick={handleLogout} style={{color: 'var(--color-destructive)'}}>
                    <LogOut size={16} /> Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page animate-fade-in">
          {children}
        </main>
      </div>

      <style>{`
        .dashboard-layout {
          display: flex;
          min-height: 100vh;
          background: var(--color-bg);
        }
        
        .dashboard-content {
          flex: 1;
          margin-left: var(--sidebar-width);
          transition: margin-left var(--duration-slow) var(--ease-out-expo);
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .dashboard-layout.sidebar-collapsed .dashboard-content {
          margin-left: var(--sidebar-collapsed);
        }
        
        .dashboard-layout.sidebar-collapsed .sidebar-section-title {
          text-align: center;
          font-size: 10px;
          padding-left: 0;
          padding-right: 0;
        }

        .dashboard-layout.sidebar-collapsed .sidebar-link {
          justify-content: center;
          padding: var(--space-3) 0;
        }

        .hide-desktop { display: none !important; }

        @media (max-width: 1024px) {
          .dashboard-content { margin-left: 0 !important; }
          .hide-desktop { display: flex !important; }
          .mobile-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.5);
            z-index: 299;
          }
        }
      `}</style>
    </div>
  )
}
