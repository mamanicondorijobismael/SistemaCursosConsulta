import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sun, Moon, Globe, ChevronDown, GraduationCap, Sparkles } from 'lucide-react'
import { useThemeStore } from '../store/themeStore'
import { useAuthStore } from '../store/authStore'

export default function PublicLayout({ children }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, toggleTheme } = useThemeStore()
  const { isAuthenticated } = useAuthStore()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMobileMenuOpen(false) }, [location])

  const navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/courses', label: 'Cursos' },
    { path: '/consultancy', label: 'Consultoría B2B' },
    { path: '/blog', label: 'Blog' },
    { path: '/pricing', label: 'Precios' },
    { path: '/about', label: 'Nosotros' },
  ]

  return (
    <div className="public-layout">
      {/* Ambient blobs */}
      <div className="ambient-blob blob-teal" />
      <div className="ambient-blob blob-amber" />

      {/* Navbar */}
      <nav className={`public-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="public-navbar-inner">
          <Link to="/" className="public-logo">
            <div className="public-logo-icon">
              <GraduationCap size={22} />
            </div>
            <span className="public-logo-text">
              Aprende<span className="text-gradient">Code</span>
            </span>
          </Link>

          <div className={`public-nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`public-nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="public-nav-mobile-actions">
              <Link to="/login" className="btn btn-outline" style={{width:'100%'}}>Iniciar Sesión</Link>
              <Link to="/register" className="btn btn-primary" style={{width:'100%'}}>Registrarse</Link>
            </div>
          </div>

          <div className="public-nav-actions">
            <button className="btn-icon btn-ghost" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                <Sparkles size={14} /> Mi Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost hide-mobile">Iniciar Sesión</Link>
                <Link to="/register" className="btn btn-primary hide-mobile">
                  Registrarse <Sparkles size={14} />
                </Link>
              </>
            )}
            <button
              className="btn-icon btn-ghost mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileMenuOpen && <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)} />}

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="public-footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="public-logo" style={{marginBottom: 'var(--space-4)'}}>
                <div className="public-logo-icon"><GraduationCap size={22} /></div>
                <span className="public-logo-text">Aprende<span className="text-gradient">Code</span></span>
              </div>
              <p className="footer-desc">
                Plataforma de educación digital y consultoría No-Code. Transforma tus ideas en realidad sin escribir código.
              </p>
              <div className="footer-social">
                {['Twitter', 'LinkedIn', 'YouTube', 'Instagram'].map(s => (
                  <a key={s} href="#" className="footer-social-link" aria-label={s}>{s[0]}</a>
                ))}
              </div>
            </div>
            <div className="footer-col">
              <h4>Plataforma</h4>
              <Link to="/courses">Cursos</Link>
              <Link to="/pricing">Precios</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/about">Nosotros</Link>
            </div>
            <div className="footer-col">
              <h4>Servicios B2B</h4>
              <Link to="/consultancy">Consultoría</Link>
              <Link to="/contact">Contacto</Link>
              <a href="#">Casos de Éxito</a>
              <a href="#">Soporte</a>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <a href="#">Privacidad</a>
              <a href="#">Términos</a>
              <a href="#">Cookies</a>
              <a href="#">GDPR</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Aprende-Code. Todos los derechos reservados.</p>
            <p>Hecho con 💚 para la comunidad No-Code</p>
          </div>
        </div>
      </footer>

      <style>{`
        .public-layout { min-height: 100vh; }

        .public-navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 300;
          padding: var(--space-3) 0;
          transition: all var(--duration-base) var(--ease-out-expo);
        }
        .public-navbar.scrolled {
          background: var(--glass-bg);
          backdrop-filter: blur(var(--glass-blur));
          -webkit-backdrop-filter: blur(var(--glass-blur));
          border-bottom: 1px solid var(--color-border);
          padding: var(--space-2) 0;
        }
        .public-navbar-inner {
          max-width: var(--max-width-wide);
          margin: 0 auto;
          padding: 0 var(--space-6);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-6);
        }

        .public-logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          text-decoration: none;
          flex-shrink: 0;
        }
        .public-logo-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }
        .public-logo-text {
          font-size: var(--text-xl);
          font-weight: 700;
        }

        .public-nav-links {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }
        .public-nav-link {
          padding: var(--space-2) var(--space-3);
          font-size: var(--text-sm);
          font-weight: 500;
          color: var(--color-fg-muted);
          border-radius: var(--radius-md);
          transition: all var(--duration-fast);
          text-decoration: none;
        }
        .public-nav-link:hover { color: var(--color-fg); background: var(--color-muted); }
        .public-nav-link.active { color: var(--color-primary); }
        .public-nav-mobile-actions { display: none; }

        .public-nav-actions {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .mobile-menu-btn { display: none !important; }

        /* Footer */
        .public-footer {
          background: var(--color-surface);
          border-top: 1px solid var(--color-border);
          padding: var(--space-16) 0 var(--space-8);
          margin-top: var(--space-24);
        }
        .footer-inner {
          max-width: var(--max-width-wide);
          margin: 0 auto;
          padding: 0 var(--space-6);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: var(--space-10);
          margin-bottom: var(--space-10);
        }
        .footer-brand {}
        .footer-desc {
          color: var(--color-fg-muted);
          font-size: var(--text-sm);
          line-height: 1.7;
          margin-bottom: var(--space-5);
        }
        .footer-social {
          display: flex;
          gap: var(--space-2);
        }
        .footer-social-link {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          background: var(--color-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: var(--text-sm);
          color: var(--color-fg-muted);
          transition: all var(--duration-fast);
        }
        .footer-social-link:hover {
          background: var(--color-primary-light);
          color: var(--color-primary);
        }
        .footer-col {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }
        .footer-col h4 {
          font-size: var(--text-sm);
          font-weight: 600;
          margin-bottom: var(--space-2);
        }
        .footer-col a {
          font-size: var(--text-sm);
          color: var(--color-fg-muted);
          transition: color var(--duration-fast);
        }
        .footer-col a:hover { color: var(--color-primary); }
        .footer-bottom {
          border-top: 1px solid var(--color-border);
          padding-top: var(--space-6);
          display: flex;
          justify-content: space-between;
          font-size: var(--text-sm);
          color: var(--color-fg-subtle);
        }

        @media (max-width: 1024px) {
          .public-nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            width: 300px;
            height: 100vh;
            background: var(--color-surface);
            flex-direction: column;
            align-items: stretch;
            padding: 80px var(--space-5) var(--space-5);
            transition: right var(--duration-slow) var(--ease-out-expo);
            z-index: 301;
            border-left: 1px solid var(--color-border);
            gap: var(--space-1);
          }
          .public-nav-links.open { right: 0; }
          .public-nav-mobile-actions {
            display: flex;
            flex-direction: column;
            gap: var(--space-3);
            margin-top: auto;
            padding-top: var(--space-6);
            border-top: 1px solid var(--color-border);
          }
          .mobile-menu-btn { display: flex !important; }
          .mobile-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.5);
            z-index: 299;
          }
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: var(--space-8);
          }
          .footer-brand { grid-column: 1 / -1; }
          .footer-bottom { flex-direction: column; gap: var(--space-2); }
        }
      `}</style>
    </div>
  )
}
