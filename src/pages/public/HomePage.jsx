import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Zap, BarChart3, Users, Star, CheckCircle2, ChevronRight, PlayCircle, GraduationCap } from 'lucide-react'
import { testimonials, plans } from '../../data/mockData'

export default function HomePage() {
  const heroRef = useRef(null)

  return (
    <div className="home-page">
      {/* ── HERO SECTION ── */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-content">
          <div className="badge badge-primary animate-fade-in-up" style={{marginBottom: 'var(--space-6)'}}>
            ✨ Plataforma Premium de Aprendizaje No-Code
          </div>
          
          <h1 className="hero-title stagger">
            <div>Aprende. Crea.</div>
            <div className="text-gradient">Transforma.</div>
          </h1>
          
          <p className="hero-subtitle animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Domina las herramientas No-Code del futuro. Construye aplicaciones web, automatiza procesos y lanza tu startup sin escribir una sola línea de código.
          </p>
          
          <div className="hero-actions animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <Link to="/register" className="btn btn-primary btn-lg">
              Comenzar Gratis <ArrowRight size={18} />
            </Link>
            <Link to="/courses" className="btn btn-outline btn-lg" style={{background: 'var(--color-surface)'}}>
              Ver Catálogo
            </Link>
          </div>
          
          <div className="hero-stats animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="hero-stat">
              <div className="avatars-group">
                {[1,2,3,4].map(i => (
                  <div key={i} className="avatar avatar-sm" style={{border: '2px solid var(--color-surface)', marginLeft: i > 1 ? '-10px' : 0}}>
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Student" />
                  </div>
                ))}
              </div>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <div className="stars">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} className="star filled" />)}
                </div>
                <span style={{fontSize: 'var(--text-xs)', color: 'var(--color-fg-muted)'}}>+5,000 estudiantes</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative Floating Elements */}
        <div className="hero-visual hide-mobile animate-slide-up">
          <div className="glass-card main-card">
            <div className="card-header">
              <div className="card-dots"><span></span><span></span><span></span></div>
              <div className="card-title">Dashboard.app</div>
            </div>
            <div className="card-body">
              <div className="mock-sidebar"></div>
              <div className="mock-content">
                <div className="mock-chart">
                  <div className="mock-bar" style={{height: '40%'}}></div>
                  <div className="mock-bar" style={{height: '70%'}}></div>
                  <div className="mock-bar" style={{height: '50%', background: 'var(--color-primary)'}}></div>
                  <div className="mock-bar" style={{height: '90%'}}></div>
                  <div className="mock-bar" style={{height: '60%'}}></div>
                </div>
                <div className="mock-grid">
                  <div className="mock-card"></div>
                  <div className="mock-card"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass-card floating-card card-1">
            <div className="flex items-center gap-3">
              <div className="avatar" style={{background: 'var(--color-success)'}}><CheckCircle2 size={20} /></div>
              <div>
                <div style={{fontWeight: 700, fontSize: 'var(--text-sm)'}}>Certificado Obtenido</div>
                <div style={{fontSize: 'var(--text-xs)', color: 'var(--color-fg-muted)'}}>Bubble Developer</div>
              </div>
            </div>
          </div>
          
          <div className="glass-card floating-card card-2">
            <div className="flex items-center gap-3">
              <div className="avatar" style={{background: 'var(--color-accent)'}}><PlayCircle size={20} /></div>
              <div>
                <div style={{fontWeight: 700, fontSize: 'var(--text-sm)'}}>Lección Completada</div>
                <div style={{fontSize: 'var(--text-xs)', color: 'var(--color-fg-muted)'}}>Automatización 101</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── B2C vs B2B SECTION ── */}
      <section className="section bg-alt">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Una plataforma. Dos soluciones.</h2>
            <p className="section-subtitle">Elige el camino que mejor se adapte a tus necesidades u objetivos de negocio.</p>
          </div>
          
          <div className="grid grid-2 mt-8">
            <div className="card card-interactive feature-card">
              <div className="feature-icon" style={{color: 'var(--color-primary)', background: 'var(--color-primary-light)'}}>
                <GraduationCap size={32} />
              </div>
              <h3 className="feature-title">Academia B2C</h3>
              <p className="feature-desc">Aprende a tu propio ritmo con cursos en video, ejercicios prácticos y proyectos reales. Obtén certificaciones reconocidas por la industria.</p>
              <ul className="feature-list">
                <li><CheckCircle2 size={16} className="text-primary" /> +50 Cursos especializados</li>
                <li><CheckCircle2 size={16} className="text-primary" /> Mentorías 1 a 1</li>
                <li><CheckCircle2 size={16} className="text-primary" /> Comunidad activa</li>
              </ul>
              <Link to="/courses" className="btn btn-outline mt-6" style={{width: '100%'}}>Explorar Academia</Link>
            </div>
            
            <div className="card card-interactive feature-card">
              <div className="feature-icon" style={{color: 'var(--color-accent)', background: 'var(--color-accent-light)'}}>
                <Users size={32} />
              </div>
              <h3 className="feature-title">Consultoría B2B</h3>
              <p className="feature-desc">Transformamos tu empresa con soluciones No-Code a medida. Desarrollamos herramientas internas, automatizaciones y portales en tiempo récord.</p>
              <ul className="feature-list">
                <li><CheckCircle2 size={16} className="text-accent" /> Desarrollo ágil 10x más rápido</li>
                <li><CheckCircle2 size={16} className="text-accent" /> Automatización de procesos</li>
                <li><CheckCircle2 size={16} className="text-accent" /> Soporte y mantenimiento continuo</li>
              </ul>
              <Link to="/consultancy" className="btn btn-outline mt-6" style={{width: '100%'}}>Servicios para Empresas</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <div className="badge badge-primary mb-4">Social Proof</div>
            <h2 className="section-title">Historias de éxito</h2>
            <p className="section-subtitle">Lo que dicen nuestros estudiantes y clientes sobre su experiencia con Aprende-Code.</p>
          </div>
          
          <div className="testimonials-grid mt-8">
            {testimonials.slice(0, 3).map((testimonial, i) => (
              <div key={testimonial.id} className="card testimonial-card animate-fade-in-up" style={{animationDelay: `${i * 0.1}s`}}>
                <div className="stars mb-4">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={16} className={index < testimonial.rating ? 'star filled' : 'star'} />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="avatar">
                    <img src={`https://i.pravatar.cc/150?u=${testimonial.id}`} alt={testimonial.name} />
                  </div>
                  <div>
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">¿Listo para dar el siguiente paso?</h2>
          <p className="cta-subtitle">Únete a miles de profesionales que ya están construyendo el futuro sin código.</p>
          <div className="flex gap-4 justify-center mt-8">
            <Link to="/register" className="btn btn-primary btn-lg">Crear Cuenta Gratis</Link>
            <Link to="/contact" className="btn btn-outline btn-lg" style={{borderColor: 'rgba(255,255,255,0.2)', color: 'white'}}>Contactar Ventas</Link>
          </div>
        </div>
      </section>

      <style>{`
        .section {
          padding: var(--space-20) 0;
        }
        .bg-alt {
          background: var(--color-bg-alt);
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
        }
        .container {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0 var(--space-6);
        }
        .text-center { text-align: center; }
        .section-title { font-size: var(--text-4xl); margin-bottom: var(--space-4); letter-spacing: -0.02em; }
        .section-subtitle { font-size: var(--text-lg); color: var(--color-fg-muted); max-width: 600px; margin: 0 auto; }
        .text-primary { color: var(--color-primary); }
        .text-accent { color: var(--color-accent); }
        
        /* Hero Section */
        .hero-section {
          min-height: 90vh;
          display: flex;
          align-items: center;
          padding: calc(var(--topbar-height) + var(--space-16)) var(--space-6) var(--space-16);
          max-width: var(--max-width-wide);
          margin: 0 auto;
          position: relative;
        }
        .hero-content {
          flex: 1;
          max-width: 600px;
          z-index: 10;
        }
        .hero-title {
          font-size: clamp(3rem, 5vw, 4.5rem);
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin-bottom: var(--space-6);
        }
        .hero-subtitle {
          font-size: var(--text-lg);
          color: var(--color-fg-muted);
          margin-bottom: var(--space-8);
          line-height: 1.6;
        }
        .hero-actions {
          display: flex;
          gap: var(--space-4);
          margin-bottom: var(--space-10);
        }
        .avatars-group { display: flex; }
        
        /* Hero Visual */
        .hero-visual {
          flex: 1;
          position: relative;
          height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1000px;
        }
        .glass-card {
          background: var(--glass-bg);
          backdrop-filter: blur(var(--glass-blur));
          -webkit-backdrop-filter: blur(var(--glass-blur));
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
        }
        .main-card {
          width: 480px;
          height: 320px;
          transform: rotateY(-5deg) rotateX(5deg);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .card-header {
          padding: var(--space-3) var(--space-4);
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          align-items: center;
          background: rgba(0,0,0,0.02);
        }
        .card-dots { display: flex; gap: 6px; margin-right: var(--space-4); }
        .card-dots span { width: 10px; height: 10px; border-radius: 50%; background: var(--color-border); }
        .card-dots span:nth-child(1) { background: var(--color-destructive); }
        .card-dots span:nth-child(2) { background: var(--color-warning); }
        .card-dots span:nth-child(3) { background: var(--color-success); }
        .card-title { font-size: var(--text-xs); font-family: var(--font-mono); color: var(--color-fg-muted); }
        .card-body {
          flex: 1;
          display: flex;
          padding: var(--space-4);
          gap: var(--space-4);
        }
        .mock-sidebar {
          width: 80px;
          background: var(--color-muted);
          border-radius: var(--radius-md);
          opacity: 0.5;
        }
        .mock-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }
        .mock-chart {
          height: 120px;
          background: var(--color-muted);
          border-radius: var(--radius-md);
          display: flex;
          align-items: flex-end;
          gap: 8px;
          padding: var(--space-3);
          opacity: 0.5;
        }
        .mock-bar {
          flex: 1;
          background: var(--color-border);
          border-radius: 4px 4px 0 0;
        }
        .mock-grid {
          display: flex;
          gap: var(--space-4);
          flex: 1;
        }
        .mock-card {
          flex: 1;
          background: var(--color-muted);
          border-radius: var(--radius-md);
          opacity: 0.5;
        }
        
        .floating-card {
          position: absolute;
          padding: var(--space-3) var(--space-4);
          border-radius: var(--radius-lg);
          animation: float 6s ease-in-out infinite;
        }
        .card-1 { top: 20%; right: 0; animation-delay: 0s; }
        .card-2 { bottom: 15%; left: 0; animation-delay: -3s; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        /* Features */
        .feature-card {
          padding: var(--space-8);
          display: flex;
          flex-direction: column;
        }
        .feature-icon {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--space-6);
        }
        .feature-title { font-size: var(--text-2xl); margin-bottom: var(--space-3); }
        .feature-desc { color: var(--color-fg-muted); margin-bottom: var(--space-6); line-height: 1.6; }
        .feature-list { display: flex; flex-direction: column; gap: var(--space-3); margin-bottom: auto; }
        .feature-list li { display: flex; align-items: center; gap: var(--space-3); font-weight: 500; }

        /* Testimonials */
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }
        .testimonial-card {
          display: flex;
          flex-direction: column;
          padding: var(--space-8);
        }
        .testimonial-text {
          font-size: var(--text-lg);
          line-height: 1.6;
          margin-bottom: var(--space-8);
          flex: 1;
          font-style: italic;
        }
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          border-top: 1px solid var(--color-border);
          padding-top: var(--space-4);
        }
        .author-name { font-weight: 700; }
        .author-role { font-size: var(--text-sm); color: var(--color-fg-muted); }

        /* CTA */
        .cta-section {
          margin: var(--space-20) var(--space-6);
          border-radius: var(--radius-2xl);
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          padding: var(--space-20) var(--space-6);
          text-align: center;
          color: white;
          position: relative;
          overflow: hidden;
        }
        .cta-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==') repeat;
          opacity: 0.5;
        }
        .cta-content { position: relative; z-index: 1; max-width: 800px; margin: 0 auto; }
        .cta-title { font-size: var(--text-5xl); margin-bottom: var(--space-4); }
        .cta-subtitle { font-size: var(--text-xl); opacity: 0.9; }

        @media (max-width: 1024px) {
          .hero-section { flex-direction: column; text-align: center; padding-top: 120px; }
          .hero-content { margin: 0 auto; }
          .hero-actions { justify-content: center; }
          .hero-stat { justify-content: center; }
          .testimonials-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 2.5rem; }
          .hero-actions { flex-direction: column; }
          .grid-2 { grid-template-columns: 1fr; }
          .testimonials-grid { grid-template-columns: 1fr; }
          .cta-title { font-size: 2rem; }
          .flex { flex-direction: column; }
        }
      `}</style>
    </div>
  )
}
