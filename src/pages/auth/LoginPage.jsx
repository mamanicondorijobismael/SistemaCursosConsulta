import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, LogIn, Github } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [roleDemo, setRoleDemo] = useState('student')
  
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simular API request
    setTimeout(() => {
      login(roleDemo)
      if (roleDemo === 'student') navigate('/dashboard')
      else if (roleDemo === 'enterprise') navigate('/enterprise')
      else if (roleDemo === 'admin' || roleDemo === 'crm') navigate('/admin')
      setIsLoading(false)
    }, 1500)
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="auth-content">
        <div className="input-group">
          <label htmlFor="email">Correo Electrónico</label>
          <div style={{position: 'relative'}}>
            <Mail size={18} className="input-icon" />
            <input 
              id="email" 
              type="email" 
              className="input input-with-icon" 
              placeholder="tu@correo.com" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
        </div>
        
        <div className="input-group">
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <label htmlFor="password">Contraseña</label>
            <Link to="/forgot-password" style={{fontSize: 'var(--text-xs)', color: 'var(--color-primary)'}}>
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <div style={{position: 'relative'}}>
            <Lock size={18} className="input-icon" />
            <input 
              id="password" 
              type="password" 
              className="input input-with-icon" 
              placeholder="••••••••" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        {/* SOLO PARA DEMO: Selector de rol */}
        <div className="input-group" style={{marginTop: 'var(--space-2)'}}>
          <label style={{fontSize: '11px', color: 'var(--color-warning)'}}>⚠️ Demo: Selecciona con qué rol quieres iniciar sesión</label>
          <select 
            className="input" 
            value={roleDemo} 
            onChange={e => setRoleDemo(e.target.value)}
            style={{borderColor: 'var(--color-warning)', padding: 'var(--space-2)'}}
          >
            <option value="student">Estudiante (B2C)</option>
            <option value="enterprise">Empresa / Enterprise (B2B)</option>
            <option value="admin">Administrador (LMS)</option>
            <option value="crm">Account Manager (CRM)</option>
          </select>
        </div>

        <button 
          type="submit" 
          className={`btn btn-primary ${isLoading ? 'btn-loading' : ''}`} 
          style={{marginTop: 'var(--space-2)'}}
        >
          {isLoading ? 'Iniciando sesión...' : <><LogIn size={18} /> Iniciar Sesión</>}
        </button>
      </form>

      <div className="auth-divider">o continúa con</div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)'}}>
        <button className="btn btn-secondary">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Google
        </button>
        <button className="btn btn-secondary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          LinkedIn
        </button>
      </div>

      <p style={{textAlign: 'center', marginTop: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--color-fg-muted)'}}>
        ¿No tienes una cuenta? <Link to="/register" style={{color: 'var(--color-primary)', fontWeight: 600}}>Regístrate aquí</Link>
      </p>
    </>
  )
}
