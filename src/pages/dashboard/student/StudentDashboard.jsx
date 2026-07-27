import { Link } from 'react-router-dom'
import { PlayCircle, Clock, CheckCircle2, Award, ArrowRight, Video } from 'lucide-react'
import { useAuthStore } from '../../../store/authStore'
import { courses, certificates } from '../../../data/mockData'

export default function StudentDashboard() {
  const { user } = useAuthStore()
  const enrolledCourses = courses.slice(0, 2)
  const myCerts = certificates.slice(0, 1)

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Bienvenido, {user?.name.split(' ')[0]} 👋</h1>
        <p className="page-subtitle">Sigue aprendiendo y construyendo tu futuro sin código.</p>
      </div>

      <div className="grid grid-3 mb-8">
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Cursos Completados</div>
              <div className="stat-card-value">{user?.coursesCompleted || 0}</div>
            </div>
            <div className="stat-card-icon" style={{background: 'var(--color-primary-light)', color: 'var(--color-primary)'}}>
              <CheckCircle2 size={24} />
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Certificaciones</div>
              <div className="stat-card-value">{user?.certificationsEarned || 0}</div>
            </div>
            <div className="stat-card-icon" style={{background: 'var(--color-accent-light)', color: 'var(--color-accent)'}}>
              <Award size={24} />
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Horas de Estudio</div>
              <div className="stat-card-value">{user?.hoursLearned || 0}h</div>
            </div>
            <div className="stat-card-icon" style={{background: 'var(--color-info-light)', color: 'var(--color-info)'}}>
              <Clock size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)'}}>
        {/* Left Column - Continue Learning */}
        <div className="flex-col gap-6">
          <div className="flex justify-between items-end mb-2">
            <h2 className="text-xl font-bold">Continuar Aprendiendo</h2>
            <Link to="/dashboard/courses" className="text-sm text-primary font-semibold flex items-center gap-1 hover:underline">
              Ver todos <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="flex-col gap-4">
            {enrolledCourses.map((course, i) => (
              <div key={course.id} className="card flex gap-5 items-center p-4 animate-fade-in-up" style={{animationDelay: `${i * 0.1}s`}}>
                <div style={{width: 120, height: 80, background: 'var(--color-muted)', borderRadius: 'var(--radius-md)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <PlayCircle size={32} className="text-fg-subtle" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-base mb-1">{course.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-fg-muted mb-3">
                    <Clock size={14} /> Lección actual: Interfaces Avanzadas
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="progress flex-1">
                      <div className="progress-fill" style={{width: `${course.progress}%`}}></div>
                    </div>
                    <span className="text-sm font-bold">{course.progress}%</span>
                  </div>
                </div>
                <button className="btn btn-primary btn-icon"><PlayCircle size={20} /></button>
              </div>
            ))}
          </div>
          
          <div className="card card-glow mt-2" style={{background: 'linear-gradient(135deg, var(--color-primary-light), transparent)'}}>
            <h3 className="font-bold text-lg mb-2">¿Buscas un nuevo desafío?</h3>
            <p className="text-sm text-fg-muted mb-4">Descubre los nuevos cursos de IA y automatización avanzada.</p>
            <Link to="/courses" className="btn btn-outline">Explorar Catálogo</Link>
          </div>
        </div>

        {/* Right Column - Mentorship & Certs */}
        <div className="flex-col gap-6">
          <div>
            <h2 className="text-xl font-bold mb-4">Próxima Mentoría</h2>
            <div className="card p-5 border-primary">
              <div className="flex items-center gap-3 mb-4">
                <div className="avatar"><img src="https://i.pravatar.cc/150?u=Dr. Roberto Silva" alt="" /></div>
                <div>
                  <div className="font-bold">Dr. Roberto Silva</div>
                  <div className="text-xs text-fg-muted">Experto en Bubble.io</div>
                </div>
              </div>
              <div className="bg-muted p-3 rounded-md mb-4 flex justify-between items-center">
                <div>
                  <div className="text-xs text-fg-muted uppercase font-bold tracking-wider mb-1">Fecha y Hora</div>
                  <div className="font-bold text-sm">Mañana, 10:00 AM</div>
                </div>
                <Video size={20} className="text-primary" />
              </div>
              <button className="btn btn-primary w-full">Unirse a la llamada</button>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-4">Certificación Reciente</h2>
            {myCerts.map(cert => (
              <div key={cert.id} className="card p-0 overflow-hidden">
                <div className="bg-muted p-4 border-b border-border text-center">
                  <Award size={40} className="text-accent mx-auto mb-2" />
                  <div className="font-bold">{cert.course}</div>
                  <div className="text-xs text-fg-muted mt-1">Obtenido el {cert.date}</div>
                </div>
                <div className="p-3 text-center">
                  <button className="btn btn-ghost btn-sm w-full">Ver Certificado</button>
                </div>
              </div>
            ))}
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
        .text-accent { color: var(--color-accent); }
        .text-fg-muted { color: var(--color-fg-muted); }
        .text-fg-subtle { color: var(--color-fg-subtle); }
        .w-full { width: 100%; }
        .p-0 { padding: 0; }
        .p-3 { padding: var(--space-3); }
        .p-4 { padding: var(--space-4); }
        .p-5 { padding: var(--space-5); }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .border-b { border-bottom: 1px solid var(--color-border); }
        .border-primary { border-color: var(--color-primary); box-shadow: 0 0 0 1px var(--color-primary); }
        .bg-muted { background: var(--color-muted); }
        .rounded-md { border-radius: var(--radius-md); }
        .tracking-wider { letter-spacing: 0.05em; }
        .uppercase { text-transform: uppercase; }
        .overflow-hidden { overflow: hidden; }
        .hover\\:underline:hover { text-decoration: underline; }
      `}</style>
    </>
  )
}
