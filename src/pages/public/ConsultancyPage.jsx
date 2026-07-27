import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Building2, Rocket, Zap, ShieldCheck, CheckCircle2, ArrowRight, BarChart3, Clock, Users } from 'lucide-react'

export default function ConsultancyPage() {
  return (
    <div className="page" style={{paddingTop: 'var(--topbar-height)'}}>
      
      {/* ── HERO SECTION B2B ── */}
      <section className="hero-b2b" style={{
        minHeight: '80vh', 
        display: 'flex', 
        alignItems: 'center', 
        padding: 'var(--space-16) var(--space-6)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Gradients */}
        <div style={{position: 'absolute', top: '-10%', right: '-5%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, var(--color-accent-light) 0%, transparent 70%)', opacity: 0.1, zIndex: 0}}></div>
        <div style={{position: 'absolute', bottom: '-10%', left: '-5%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, var(--color-primary-light) 0%, transparent 70%)', opacity: 0.1, zIndex: 0}}></div>

        <div className="container" style={{position: 'relative', zIndex: 10, maxWidth: 'var(--max-width)'}}>
          <div className="grid grid-2" style={{alignItems: 'center', gap: 'var(--space-12)'}}>
            
            <div className="animate-fade-in-up">
              <div className="badge badge-accent mb-6">Aprende-Code Enterprise</div>
              <h1 style={{fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 'var(--space-6)'}}>
                Desarrollo a medida, <br/>
                <span className="text-gradient" style={{backgroundImage: 'linear-gradient(135deg, var(--color-accent), var(--color-primary))'}}>10x más rápido.</span>
              </h1>
              <p style={{fontSize: 'var(--text-lg)', color: 'var(--color-fg-muted)', marginBottom: 'var(--space-8)', lineHeight: 1.6, maxWidth: 500}}>
                Transformamos tu empresa con soluciones de software robustas usando tecnología No-Code. Reducimos el tiempo y costo de desarrollo sin sacrificar escalabilidad ni seguridad.
              </p>
              
              <div className="flex gap-4">
                <Link to="/contact" className="btn btn-primary btn-lg" style={{background: 'var(--color-accent)', borderColor: 'var(--color-accent)', color: '#000'}}>
                  Agendar Consultoría <ArrowRight size={18} />
                </Link>
                <a href="#services" className="btn btn-outline btn-lg">Ver Servicios</a>
              </div>
              
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-border">
                <div>
                  <div className="font-bold text-xl">4 Semanas</div>
                  <div className="text-sm text-fg-muted">Tiempo promedio de entrega</div>
                </div>
                <div>
                  <div className="font-bold text-xl">-60%</div>
                  <div className="text-sm text-fg-muted">Reducción en costos</div>
                </div>
                <div>
                  <div className="font-bold text-xl">100%</div>
                  <div className="text-sm text-fg-muted">Propiedad del código</div>
                </div>
              </div>
            </div>

            <div className="hide-mobile animate-slide-up" style={{position: 'relative'}}>
              <div className="card card-glass p-0 overflow-hidden" style={{border: '1px solid var(--color-accent)'}}>
                <div className="bg-muted p-4 border-b border-border flex justify-between items-center">
                  <div className="font-bold text-sm flex items-center gap-2"><Building2 size={16} className="text-accent"/> Portal CRM LogiTrack</div>
                  <div className="badge badge-success">En Producción</div>
                </div>
                <div className="p-6">
                  <div className="flex gap-4 mb-6">
                    <div className="flex-1 bg-surface rounded-md p-4 text-center">
                      <div className="text-2xl font-bold mb-1">12k</div>
                      <div className="text-xs text-fg-muted">Envíos/mes</div>
                    </div>
                    <div className="flex-1 bg-surface rounded-md p-4 text-center">
                      <div className="text-2xl font-bold mb-1 text-success">+35%</div>
                      <div className="text-xs text-fg-muted">Eficiencia</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-surface rounded-md border border-border">
                      <div className="flex items-center gap-3"><Zap size={16} className="text-warning"/> Automatización de Facturas</div>
                      <CheckCircle2 size={16} className="text-success"/>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-surface rounded-md border border-border">
                      <div className="flex items-center gap-3"><Users size={16} className="text-info"/> Portal de Clientes (Bubble)</div>
                      <CheckCircle2 size={16} className="text-success"/>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── OUR EXPERTISE ── */}
      <section id="services" className="section bg-alt" style={{padding: 'var(--space-20) 0'}}>
        <div className="container" style={{maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--space-6)'}}>
          <div className="text-center mb-16">
            <h2 style={{fontSize: 'var(--text-4xl)', fontWeight: 700, marginBottom: 'var(--space-4)'}}>¿Qué podemos construir para ti?</h2>
            <p style={{fontSize: 'var(--text-lg)', color: 'var(--color-fg-muted)', maxWidth: 600, margin: '0 auto'}}>
              Nuestro equipo de expertos certificados diseña arquitecturas a medida utilizando las herramientas más potentes del mercado.
            </p>
          </div>

          <div className="grid grid-3" style={{gap: 'var(--space-8)'}}>
            <div className="card card-interactive">
              <div className="avatar mb-6" style={{background: 'var(--color-primary-light)', color: 'var(--color-primary)', width: 64, height: 64}}>
                <Rocket size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Aplicaciones Web (SaaS)</h3>
              <p className="text-fg-muted mb-4">Construimos plataformas SaaS escalables con Bubble.io. Sistemas de autenticación, pagos recurrentes (Stripe) y dashboards analíticos complejos.</p>
            </div>
            
            <div className="card card-interactive">
              <div className="avatar mb-6" style={{background: 'var(--color-warning-light)', color: 'var(--color-warning)', width: 64, height: 64}}>
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Automatización de Procesos</h3>
              <p className="text-fg-muted mb-4">Conectamos tu ecosistema de herramientas mediante Make y Zapier. Eliminamos tareas manuales, ahorrando cientos de horas a tu equipo.</p>
            </div>
            
            <div className="card card-interactive">
              <div className="avatar mb-6" style={{background: 'var(--color-info-light)', color: 'var(--color-info)', width: 64, height: 64}}>
                <BarChart3 size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Portales Internos y CRM</h3>
              <p className="text-fg-muted mb-4">Desarrollamos herramientas a medida para la gestión de tu empresa. Conectamos Airtable y herramientas de frontend para crear CRMs perfectos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section" style={{padding: 'var(--space-20) 0'}}>
        <div className="container" style={{maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--space-6)'}}>
          <div className="grid grid-2" style={{alignItems: 'center', gap: 'var(--space-16)'}}>
            
            <div>
              <h2 style={{fontSize: 'var(--text-4xl)', fontWeight: 700, marginBottom: 'var(--space-6)'}}>Nuestro proceso ágil</h2>
              <p style={{fontSize: 'var(--text-lg)', color: 'var(--color-fg-muted)', marginBottom: 'var(--space-8)'}}>
                Trabajamos de manera transparente y colaborativa. Desde el día 1 tendrás acceso a tu Panel Corporativo para ver el progreso en tiempo real.
              </p>
              
              <div className="flex-col gap-6">
                {[
                  { title: 'Descubrimiento y Arquitectura', desc: 'Analizamos tus necesidades y diseñamos el mapa de datos y la arquitectura técnica.', icon: <Search size={24} /> },
                  { title: 'Diseño UI/UX (Figma)', desc: 'Creamos prototipos de alta fidelidad para asegurar la mejor experiencia de usuario.', icon: <Paintbrush size={24} /> },
                  { title: 'Desarrollo No-Code', desc: 'Construimos la solución iterativamente mostrando avances semanales.', icon: <Code2 size={24} /> },
                  { title: 'Testing y Despliegue', desc: 'Pruebas rigurosas y lanzamiento a producción con soporte continuo.', icon: <Rocket size={24} /> },
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0" style={{
                      width: 48, height: 48, borderRadius: 'var(--radius-full)', 
                      background: 'var(--color-surface)', border: '1px solid var(--color-border)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--color-accent)'
                    }}>
                      {i+1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{step.title}</h4>
                      <p className="text-sm text-fg-muted">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card p-8 bg-muted border-border" style={{borderWidth: 1, borderStyle: 'solid'}}>
              <h3 className="text-2xl font-bold mb-6">Inicia tu transformación</h3>
              <form className="flex-col gap-4">
                <div className="input-group">
                  <label>Nombre Completo</label>
                  <input type="text" className="input" placeholder="Ej. Ana Pérez" />
                </div>
                <div className="input-group">
                  <label>Empresa</label>
                  <input type="text" className="input" placeholder="Ej. TechCorp" />
                </div>
                <div className="input-group">
                  <label>Correo Corporativo</label>
                  <input type="email" className="input" placeholder="ana@techcorp.com" />
                </div>
                <div className="input-group">
                  <label>¿Qué necesitas construir?</label>
                  <textarea className="input" rows="4" placeholder="Cuentanos brevemente sobre tu proyecto..."></textarea>
                </div>
                <button type="button" className="btn btn-primary btn-lg mt-2" style={{width: '100%', background: 'var(--color-accent)', borderColor: 'var(--color-accent)', color: '#000'}}>
                  Solicitar Cotización Gratuita
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      <style>{`
        .bg-alt { background: var(--color-bg-alt); }
        .text-xl { font-size: var(--text-xl); }
        .text-lg { font-size: var(--text-lg); }
        .text-sm { font-size: var(--text-sm); }
        .text-xs { font-size: var(--text-xs); }
        .font-bold { font-weight: 700; }
        .text-primary { color: var(--color-primary); }
        .text-accent { color: var(--color-accent); }
        .text-warning { color: var(--color-warning); }
        .text-info { color: var(--color-info); }
        .text-success { color: var(--color-success); }
        .text-fg-muted { color: var(--color-fg-muted); }
        
        .border-t { border-top: 1px solid var(--color-border); }
        .border-b { border-bottom: 1px solid var(--color-border); }
        .border-border { border-color: var(--color-border); }
        .bg-muted { background: var(--color-muted); }
        .bg-surface { background: var(--color-surface); }
        
        .p-0 { padding: 0; }
        .p-3 { padding: var(--space-3); }
        .p-4 { padding: var(--space-4); }
        .p-6 { padding: var(--space-6); }
        .p-8 { padding: var(--space-8); }
        .mb-1 { margin-bottom: var(--space-1); }
        .mb-3 { margin-bottom: var(--space-3); }
        .mb-4 { margin-bottom: var(--space-4); }
        .mb-6 { margin-bottom: var(--space-6); }
        .mb-8 { margin-bottom: var(--space-8); }
        .mb-16 { margin-bottom: var(--space-16); }
        .mt-2 { margin-top: var(--space-2); }
        .mt-8 { margin-top: var(--space-8); }
        .pt-8 { padding-top: var(--space-8); }
        
        .rounded-md { border-radius: var(--radius-md); }
        .overflow-hidden { overflow: hidden; }
        .flex-1 { flex: 1; }
        .flex-shrink-0 { flex-shrink: 0; }
        .text-center { text-align: center; }
        .space-y-3 > * + * { margin-top: var(--space-3); }
      `}</style>
    </div>
  )
}

// Iconos que faltaban importar nativamente en lucide
function Search(props) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width={props.size||24} height={props.size||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
}
function Paintbrush(props) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width={props.size||24} height={props.size||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg>
}
function Code2(props) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width={props.size||24} height={props.size||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
}
