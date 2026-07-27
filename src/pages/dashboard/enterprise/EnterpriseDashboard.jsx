import { Link } from 'react-router-dom'
import { Briefcase, Ticket, FileSpreadsheet, ArrowRight, AlertCircle, CheckCircle2, Clock } from 'lucide-react'
import { useAuthStore } from '../../../store/authStore'
import { projects, tickets, quotes } from '../../../data/mockData'

export default function EnterpriseDashboard() {
  const { user } = useAuthStore()
  
  // Filter mock data for this enterprise
  const activeProjects = projects.filter(p => p.status === 'in_progress')
  const activeTickets = tickets.filter(t => t.status !== 'resolved')
  const pendingQuotes = quotes.filter(q => q.status === 'sent' || q.status === 'viewed')

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Panel Corporativo</h1>
        <p className="page-subtitle">Bienvenido de nuevo, {user?.name}. Aquí está el resumen de la cuenta de {user?.company}.</p>
      </div>

      <div className="grid grid-3 mb-8">
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Proyectos Activos</div>
              <div className="stat-card-value">{activeProjects.length}</div>
            </div>
            <div className="stat-card-icon" style={{background: 'var(--color-primary-light)', color: 'var(--color-primary)'}}>
              <Briefcase size={24} />
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Tickets Abiertos</div>
              <div className="stat-card-value text-warning">{activeTickets.length}</div>
            </div>
            <div className="stat-card-icon" style={{background: 'var(--color-warning-light)', color: 'var(--color-warning)'}}>
              <Ticket size={24} />
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Cotizaciones Pdtes.</div>
              <div className="stat-card-value text-info">{pendingQuotes.length}</div>
            </div>
            <div className="stat-card-icon" style={{background: 'var(--color-info-light)', color: 'var(--color-info)'}}>
              <FileSpreadsheet size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)'}}>
        {/* Left Column */}
        <div className="flex-col gap-6">
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Proyectos en Desarrollo</h2>
              <Link to="/enterprise/projects" className="btn btn-ghost btn-sm">Ver todos</Link>
            </div>
            
            <div className="flex-col gap-4">
              {activeProjects.map(project => (
                <div key={project.id} className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{project.name}</h3>
                      <div className="text-sm text-fg-muted mt-1">
                        Gerente de Cuenta: {project.manager}
                      </div>
                    </div>
                    <div className="badge badge-primary">Fase actual: {project.phases.find(p => p.status === 'in_progress')?.name || 'Planificación'}</div>
                  </div>
                  
                  <div className="mb-2 flex justify-between text-sm font-semibold">
                    <span>Progreso Total</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="progress mb-4">
                    <div className="progress-fill bg-primary" style={{width: `${project.progress}%`}}></div>
                  </div>
                  
                  <div className="grid grid-4 gap-2 text-center text-xs">
                    {project.phases.map((phase, i) => (
                      <div key={i} className={`p-2 rounded-md ${phase.status === 'completed' ? 'bg-success-light text-success' : phase.status === 'in_progress' ? 'bg-primary-light text-primary font-bold' : 'bg-muted text-fg-muted'}`}>
                        {phase.name}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-col gap-6">
          <div className="card card-glow" style={{background: 'linear-gradient(135deg, var(--color-surface), var(--color-muted))'}}>
            <h2 className="text-lg font-bold mb-4">Tu Account Manager</h2>
            <div className="flex items-center gap-4 mb-4">
              <div className="avatar avatar-lg"><img src="https://i.pravatar.cc/150?u=Ana Martínez" alt="" /></div>
              <div>
                <div className="font-bold text-lg">Ana Martínez</div>
                <div className="text-sm text-fg-muted">Senior Consultant</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="btn btn-primary flex-1">Agendar Llamada</button>
              <button className="btn btn-outline flex-1">Enviar Mensaje</button>
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-bold mb-4">Tickets Recientes</h2>
            <div className="flex-col gap-3">
              {activeTickets.length > 0 ? (
                activeTickets.map(ticket => (
                  <div key={ticket.id} className="p-3 bg-muted rounded-lg flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-sm mb-1">{ticket.subject}</div>
                      <div className="flex items-center gap-2 text-xs text-fg-muted">
                        <Clock size={12} /> Creado el {ticket.created}
                      </div>
                    </div>
                    <div className={`badge ${ticket.priority === 'high' || ticket.priority === 'critical' ? 'badge-warning' : 'badge-info'}`}>
                      {ticket.status === 'in_progress' ? 'En proceso' : 'Abierto'}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center p-4 text-fg-muted text-sm">No hay tickets abiertos. ¡Todo funciona perfecto!</div>
              )}
              <Link to="/enterprise/tickets" className="text-sm text-primary text-center font-semibold block mt-2 hover:underline">
                Crear nuevo ticket
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .text-xl { font-size: var(--text-xl); }
        .text-lg { font-size: var(--text-lg); }
        .text-base { font-size: var(--text-base); }
        .text-sm { font-size: var(--text-sm); }
        .text-xs { font-size: var(--text-xs); }
        .font-bold { font-weight: 700; }
        .font-semibold { font-weight: 600; }
        .text-primary { color: var(--color-primary); }
        .text-warning { color: var(--color-warning); }
        .text-info { color: var(--color-info); }
        .text-success { color: var(--color-success); }
        .text-fg-muted { color: var(--color-fg-muted); }
        .bg-primary { background: var(--color-primary); }
        .bg-primary-light { background: var(--color-primary-light); }
        .bg-success-light { background: rgba(34, 197, 94, 0.1); }
        .bg-muted { background: var(--color-muted); }
        .border-border { border-color: var(--color-border); }
        .rounded-lg { border-radius: var(--radius-lg); }
        .rounded-md { border-radius: var(--radius-md); }
        .p-2 { padding: var(--space-2); }
        .p-3 { padding: var(--space-3); }
        .p-4 { padding: var(--space-4); }
        .mb-1 { margin-bottom: var(--space-1); }
        .mb-2 { margin-bottom: var(--space-2); }
        .mb-4 { margin-bottom: var(--space-4); }
        .mt-1 { margin-top: var(--space-1); }
        .block { display: block; }
        .grid-4 { grid-template-columns: repeat(4, 1fr); }
        .hover\\:underline:hover { text-decoration: underline; }
      `}</style>
    </>
  )
}
