import { Link } from 'react-router-dom'
import { GraduationCap, ArrowLeft } from 'lucide-react'

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-layout">
      {/* Ambient blobs */}
      <div className="ambient-blob blob-teal" />
      <div className="ambient-blob blob-amber" />
      
      <div className="auth-container">
        <Link to="/" className="auth-back-link">
          <ArrowLeft size={16} /> Volver al inicio
        </Link>
        
        <div className="auth-card card-glass animate-modal-in">
          <div className="auth-header">
            <Link to="/" className="auth-logo">
              <div className="auth-logo-icon">
                <GraduationCap size={24} />
              </div>
              <span className="auth-logo-text">Aprende<span className="text-gradient">Code</span></span>
            </Link>
            <h1 className="auth-title">{title}</h1>
            {subtitle && <p className="auth-subtitle">{subtitle}</p>}
          </div>
          
          <div className="auth-content">
            {children}
          </div>
        </div>
      </div>
      
      <style>{`
        .auth-layout {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-6);
          position: relative;
          overflow: hidden;
        }
        
        .auth-container {
          width: 100%;
          max-width: 440px;
          position: relative;
          z-index: 10;
        }
        
        .auth-back-link {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          color: var(--color-fg-muted);
          font-size: var(--text-sm);
          font-weight: 500;
          margin-bottom: var(--space-6);
          transition: color var(--duration-fast);
        }
        .auth-back-link:hover {
          color: var(--color-primary);
        }
        
        .auth-card {
          padding: var(--space-8);
          border-radius: var(--radius-xl);
        }
        
        .auth-header {
          text-align: center;
          margin-bottom: var(--space-6);
        }
        
        .auth-logo {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          text-decoration: none;
          margin-bottom: var(--space-6);
        }
        
        .auth-logo-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }
        
        .auth-logo-text {
          font-size: var(--text-2xl);
          font-weight: 700;
          color: var(--color-fg);
        }
        
        .auth-title {
          font-size: var(--text-2xl);
          font-weight: 700;
          margin-bottom: var(--space-2);
          color: var(--color-fg);
        }
        
        .auth-subtitle {
          color: var(--color-fg-muted);
          font-size: var(--text-sm);
        }
        
        .auth-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }
        
        .auth-divider {
          display: flex;
          align-items: center;
          text-align: center;
          color: var(--color-fg-muted);
          font-size: var(--text-xs);
          margin: var(--space-2) 0;
        }
        
        .auth-divider::before,
        .auth-divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid var(--color-border);
        }
        
        .auth-divider::before { margin-right: .5em; }
        .auth-divider::after { margin-left: .5em; }
        
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        
        .animate-modal-in {
          animation: modalIn 0.5s var(--ease-spring) forwards;
        }
        
        @media (max-width: 480px) {
          .auth-card { padding: var(--space-6); }
          .auth-layout { padding: var(--space-4); align-items: flex-start; }
          .auth-container { margin-top: var(--space-8); }
        }
      `}</style>
    </div>
  )
}
