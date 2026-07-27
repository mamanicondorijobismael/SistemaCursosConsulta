import { useState } from 'react'
import { Briefcase, FileText, LayoutList, Calendar, CheckCircle2, Circle, MoreVertical, Plus } from 'lucide-react'
import { projects } from '../../../data/mockData'

export default function EnterpriseProjects() {
  const [view, setView] = useState('list') // 'list' | 'timeline'
  const activeProjects = projects.filter(p => p.status === 'in_progress' || p.status === 'completed')

  return (
    <>
      <div className="page-header flex justify-between items-end">
        <div>
          <h1 className="page-title">Tus Proyectos</h1>
          <p className="page-subtitle">Seguimiento en tiempo real de tus desarrollos y consultorías No-Code.</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-muted p-1 rounded-md flex">
            <button 
              className={`btn ${view === 'list' ? 'bg-surface shadow-sm' : 'btn-ghost text-fg-muted'} btn-sm px-3`}
              onClick={() => setView('list')}
            >
              <LayoutList size={16} className="mr-1" /> Lista
            </button>
            <button 
              className={`btn ${view === 'timeline' ? 'bg-surface shadow-sm' : 'btn-ghost text-fg-muted'} btn-sm px-3`}
              onClick={() => setView('timeline')}
            >
              <Calendar size={16} className="mr-1" /> Timeline
            </button>
          </div>
          <button className="btn btn-primary"><Plus size={16} /> Solicitar Nuevo</button>
        </div>
      </div>

      <div className="flex-col gap-6">
        {activeProjects.map(project => (
          <div key={project.id} className="card p-0 overflow-hidden">
            <div className="p-5 border-b border-border flex justify-between items-center bg-muted">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Briefcase size={20} className="text-primary" /> {project.name}
                </h2>
                <div className="text-sm text-fg-muted flex gap-4 mt-2">
                  <span>Manager: <strong className="text-fg">{project.manager}</strong></span>
                  <span>Presupuesto: <strong className="text-fg">${project.budget.toLocaleString()}</strong></span>
                  <span>Fechas: <strong className="text-fg">{project.startDate} - {project.endDate}</strong></span>
                </div>
              </div>
              <div className="text-right">
                <div className="badge badge-primary mb-2">
                  {project.status === 'completed' ? 'Completado' : 'En Progreso'}
                </div>
                <div className="font-bold text-lg">{project.progress}% Completado</div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-fg-muted">Fases del Proyecto</h3>
              
              <div className="relative">
                {/* Timeline connector line */}
                <div className="absolute top-4 bottom-4 left-4 w-0.5 bg-border z-0"></div>
                
                <div className="flex-col gap-4 relative z-10">
                  {project.phases.map((phase, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="mt-1 bg-surface p-1 rounded-full flex-shrink-0">
                        {phase.status === 'completed' ? (
                          <CheckCircle2 size={24} className="text-success bg-surface rounded-full" />
                        ) : phase.status === 'in_progress' ? (
                          <Circle size={24} className="text-primary bg-surface rounded-full" style={{fill: 'var(--color-primary-light)'}} />
                        ) : (
                          <Circle size={24} className="text-fg-subtle bg-surface rounded-full" />
                        )}
                      </div>
                      
                      <div className={`card flex-1 p-4 ${phase.status === 'in_progress' ? 'border-primary shadow-sm' : 'border-transparent shadow-none bg-muted/50'}`}>
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-bold text-base">{phase.name}</h4>
                          <span className={`badge ${
                            phase.status === 'completed' ? 'badge-success' : 
                            phase.status === 'in_progress' ? 'badge-primary' : 'bg-transparent text-fg-muted'
                          }`}>
                            {phase.status === 'completed' ? 'Completado' : 
                             phase.status === 'in_progress' ? 'En Desarrollo' : 'Pendiente'}
                          </span>
                        </div>
                        
                        {phase.status !== 'not_started' && (
                          <>
                            <div className="progress mt-3">
                              <div className={`progress-fill ${phase.status === 'completed' ? 'bg-success' : 'bg-primary'}`} style={{width: `${phase.progress}%`}}></div>
                            </div>
                            <div className="text-right text-xs mt-1 text-fg-muted">{phase.progress}%</div>
                          </>
                        )}
                        
                        {phase.status === 'in_progress' && (
                          <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                            <div className="text-sm">
                              <span className="text-fg-muted">Entregable próximo:</span> <strong>Prototipo UI Figma</strong>
                            </div>
                            <button className="btn btn-outline btn-sm">Ver Detalles</button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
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
        .text-success { color: var(--color-success); }
        .text-fg { color: var(--color-fg); }
        .text-fg-muted { color: var(--color-fg-muted); }
        .text-fg-subtle { color: var(--color-fg-subtle); }
        
        .bg-primary { background: var(--color-primary); }
        .bg-success { background: var(--color-success); }
        .bg-muted { background: var(--color-muted); }
        .bg-muted\\/50 { background: rgba(var(--color-muted-rgb, 243, 244, 246), 0.5); }
        .bg-surface { background: var(--color-surface); }
        .bg-border { background: var(--color-border); }
        .bg-transparent { background: transparent; }
        
        .border-border { border-color: var(--color-border); }
        .border-b { border-bottom: 1px solid var(--color-border); }
        .border-t { border-top: 1px solid var(--color-border); }
        .border-primary { border-color: var(--color-primary); box-shadow: 0 0 0 1px var(--color-primary); }
        .border-transparent { border-color: transparent; }
        
        .uppercase { text-transform: uppercase; }
        .tracking-wider { letter-spacing: 0.05em; }
        .text-right { text-align: right; }
        
        .p-0 { padding: 0; }
        .p-1 { padding: var(--space-1); }
        .p-4 { padding: var(--space-4); }
        .p-5 { padding: var(--space-5); }
        .p-6 { padding: var(--space-6); }
        .px-3 { padding-left: var(--space-3); padding-right: var(--space-3); }
        .pt-4 { padding-top: var(--space-4); }
        .mb-2 { margin-bottom: var(--space-2); }
        .mb-4 { margin-bottom: var(--space-4); }
        .mt-1 { margin-top: var(--space-1); }
        .mt-2 { margin-top: var(--space-2); }
        .mt-3 { margin-top: var(--space-3); }
        .mt-4 { margin-top: var(--space-4); }
        .mr-1 { margin-right: var(--space-1); }
        
        .rounded-md { border-radius: var(--radius-md); }
        .rounded-full { border-radius: 9999px; }
        
        .relative { position: relative; }
        .absolute { position: absolute; }
        .top-4 { top: var(--space-4); }
        .bottom-4 { bottom: var(--space-4); }
        .left-4 { left: var(--space-4); }
        .z-0 { z-index: 0; }
        .z-10 { z-index: 10; }
        .w-0\\.5 { width: 2px; }
        
        .overflow-hidden { overflow: hidden; }
        .flex-shrink-0 { flex-shrink: 0; }
        .shadow-sm { box-shadow: var(--shadow-sm); }
        .shadow-none { box-shadow: none; }
      `}</style>
    </>
  )
}
