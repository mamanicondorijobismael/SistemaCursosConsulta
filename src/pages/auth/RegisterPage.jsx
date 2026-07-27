import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Briefcase, GraduationCap, Building2 } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [accountType, setAccountType] = useState('student')
  const [isLoading, setIsLoading] = useState(false)
  
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    setTimeout(() => {
      login(accountType)
      navigate(accountType === 'student' ? '/dashboard' : '/enterprise')
      setIsLoading(false)
    }, 1500)
  }

  return (
    <>
      {step === 1 ? (
        <div className="auth-content">
          <p style={{textAlign: 'center', color: 'var(--color-fg-muted)', marginBottom: 'var(--space-4)'}}>
            Elige cómo deseas usar Aprende-Code
          </p>
          
          <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--space-4)'}}>
            <button 
              className={`card card-interactive ${accountType === 'student' ? 'card-glow' : ''}`}
              style={{
                borderColor: accountType === 'student' ? 'var(--color-primary)' : 'var(--color-border)',
                background: accountType === 'student' ? 'var(--color-primary-light)' : 'var(--color-surface)',
                display: 'flex', alignItems: 'center', gap: 'var(--space-4)', textAlign: 'left', padding: 'var(--space-4)'
              }}
              onClick={() => setAccountType('student')}
            >
              <div className="avatar" style={{background: 'var(--color-primary)', width: 48, height: 48}}>
                <GraduationCap size={24} />
              </div>
              <div>
                <div style={{fontWeight: 700, fontSize: 'var(--text-lg)'}}>Estudiante (B2C)</div>
                <div style={{color: 'var(--color-fg-muted)', fontSize: 'var(--text-sm)'}}>Aprenderé No-Code, haré cursos y buscaré certificaciones.</div>
              </div>
            </button>
            
            <button 
              className={`card card-interactive ${accountType === 'enterprise' ? 'card-glow' : ''}`}
              style={{
                borderColor: accountType === 'enterprise' ? 'var(--color-primary)' : 'var(--color-border)',
                background: accountType === 'enterprise' ? 'var(--color-primary-light)' : 'var(--color-surface)',
                display: 'flex', alignItems: 'center', gap: 'var(--space-4)', textAlign: 'left', padding: 'var(--space-4)'
              }}
              onClick={() => setAccountType('enterprise')}
            >
              <div className="avatar" style={{background: 'var(--color-accent)', width: 48, height: 48}}>
                <Building2 size={24} />
              </div>
              <div>
                <div style={{fontWeight: 700, fontSize: 'var(--text-lg)'}}>Empresa (B2B)</div>
                <div style={{color: 'var(--color-fg-muted)', fontSize: 'var(--text-sm)'}}>Busco consultoría y desarrollo No-Code para mi negocio.</div>
              </div>
            </button>
          </div>
          
          <button 
            className="btn btn-primary btn-lg" 
            style={{marginTop: 'var(--space-4)', width: '100%'}}
            onClick={() => setStep(2)}
          >
            Continuar
          </button>
        </div>
      ) : (
        <form onSubmit={handleRegister} className="auth-content animate-fade-in-up">
          <div style={{display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-2)'}}>
            <div className="input-group" style={{flex: 1}}>
              <label>Nombre</label>
              <div style={{position: 'relative'}}>
                <User size={18} className="input-icon" />
                <input type="text" className="input input-with-icon" placeholder="Juan" required />
              </div>
            </div>
            <div className="input-group" style={{flex: 1}}>
              <label>Apellidos</label>
              <input type="text" className="input" placeholder="Pérez" required />
            </div>
          </div>
          
          {accountType === 'enterprise' && (
            <div className="input-group">
              <label>Nombre de la Empresa</label>
              <div style={{position: 'relative'}}>
                <Briefcase size={18} className="input-icon" />
                <input type="text" className="input input-with-icon" placeholder="Ej. TechCorp" required />
              </div>
            </div>
          )}
          
          <div className="input-group">
            <label>Correo Electrónico</label>
            <div style={{position: 'relative'}}>
              <Mail size={18} className="input-icon" />
              <input type="email" className="input input-with-icon" placeholder="tu@correo.com" required />
            </div>
          </div>
          
          <div className="input-group">
            <label>Contraseña</label>
            <div style={{position: 'relative'}}>
              <Lock size={18} className="input-icon" />
              <input type="password" className="input input-with-icon" placeholder="••••••••" required />
            </div>
            <div style={{display: 'flex', gap: '4px', marginTop: '4px'}}>
              <div style={{height: 4, flex: 1, background: 'var(--color-success)', borderRadius: 2}}></div>
              <div style={{height: 4, flex: 1, background: 'var(--color-success)', borderRadius: 2}}></div>
              <div style={{height: 4, flex: 1, background: 'var(--color-warning)', borderRadius: 2}}></div>
              <div style={{height: 4, flex: 1, background: 'var(--color-muted)', borderRadius: 2}}></div>
            </div>
            <span style={{fontSize: '11px', color: 'var(--color-fg-subtle)', marginTop: 2}}>Fuerte</span>
          </div>
          
          <label style={{display: 'flex', gap: 'var(--space-2)', alignItems: 'flex-start', marginTop: 'var(--space-2)', cursor: 'pointer'}}>
            <input type="checkbox" required style={{marginTop: 4}} />
            <span style={{fontSize: 'var(--text-xs)', color: 'var(--color-fg-muted)'}}>
              Acepto los <a href="#" style={{color: 'var(--color-primary)'}}>Términos de Servicio</a> y la <a href="#" style={{color: 'var(--color-primary)'}}>Política de Privacidad</a> de Aprende-Code.
            </span>
          </label>

          <div style={{display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)'}}>
            <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
              Volver
            </button>
            <button type="submit" className={`btn btn-primary ${isLoading ? 'btn-loading' : ''}`} style={{flex: 1}}>
              {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </button>
          </div>
        </form>
      )}

      <p style={{textAlign: 'center', marginTop: 'var(--space-6)', fontSize: 'var(--text-sm)', color: 'var(--color-fg-muted)'}}>
        ¿Ya tienes cuenta? <Link to="/login" style={{color: 'var(--color-primary)', fontWeight: 600}}>Inicia sesión aquí</Link>
      </p>
    </>
  )
}
