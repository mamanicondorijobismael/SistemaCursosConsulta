import { useParams, Link } from 'react-router-dom'
import { PlayCircle, Clock, Users, Star, CheckCircle2, ChevronDown, GraduationCap, Lock, Zap } from 'lucide-react'
import { courses } from '../../data/mockData'

export default function CourseDetailPage() {
  const { slug } = useParams()
  // Mock finding course
  const course = courses.find(c => c.slug === slug) || courses[0]

  return (
    <div className="page" style={{maxWidth: 'var(--max-width)', padding: 'var(--space-4) 0'}}>
      {/* Breadcrumbs */}
      <div className="breadcrumbs" style={{padding: '0 var(--space-6)'}}>
        <Link to="/">Inicio</Link> <span className="separator">/</span>
        <Link to="/courses">Cursos</Link> <span className="separator">/</span>
        <span className="current">{course.category}</span>
      </div>

      <div className="course-detail-layout mt-6">
        {/* Main Content */}
        <div className="course-main">
          {/* Header */}
          <div className="course-header card-glass" style={{padding: 'var(--space-8)', marginBottom: 'var(--space-8)', position: 'relative', overflow: 'hidden'}}>
            <div className="ambient-blob blob-teal" style={{opacity: 0.5}} />
            
            <div className="badge badge-primary mb-4">{course.category}</div>
            <h1 style={{fontSize: 'var(--text-4xl)', fontWeight: 700, marginBottom: 'var(--space-4)', letterSpacing: '-0.02em'}}>{course.title}</h1>
            <p style={{fontSize: 'var(--text-lg)', color: 'var(--color-fg-muted)', marginBottom: 'var(--space-6)', maxWidth: 800}}>{course.description}</p>
            
            <div style={{display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap', alignItems: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 'var(--space-2)'}}>
                <div className="avatar"><img src={`https://i.pravatar.cc/150?u=${course.instructor.name}`} alt="" /></div>
                <div>
                  <div style={{fontSize: 'var(--text-xs)', color: 'var(--color-fg-muted)'}}>Instructor</div>
                  <div style={{fontWeight: 600}}>{course.instructor.name}</div>
                </div>
              </div>
              
              <div className="stars" style={{gap: 4}}>
                <Star size={18} className="star filled" />
                <span style={{fontWeight: 700, fontSize: 'var(--text-lg)', marginLeft: 4}}>{course.rating}</span>
                <span style={{color: 'var(--color-fg-muted)', textDecoration: 'underline'}}>({course.reviews} reviews)</span>
              </div>
              
              <div style={{display: 'flex', alignItems: 'center', gap: 6, color: 'var(--color-fg-subtle)'}}>
                <Users size={18} /> {course.students} estudiantes
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 6, color: 'var(--color-fg-subtle)'}}>
                <Clock size={18} /> {course.duration}
              </div>
            </div>
          </div>

          <h2 style={{fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-4)'}}>Lo que aprenderás</h2>
          <div className="grid grid-2 mb-8">
            {[
              'Desarrollar aplicaciones completas sin escribir código',
              'Configurar bases de datos y relaciones complejas',
              'Implementar sistemas de autenticación y roles de usuario',
              'Conectar APIs externas y servicios de terceros',
              'Diseñar interfaces responsivas y atractivas',
              'Desplegar tu aplicación a producción de manera segura'
            ].map((item, i) => (
              <div key={i} style={{display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start'}}>
                <CheckCircle2 size={20} className="text-primary" style={{flexShrink: 0, marginTop: 2}} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <h2 style={{fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-4)'}}>Contenido del curso</h2>
          <div style={{display: 'flex', justifyContent: 'space-between', color: 'var(--color-fg-muted)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-4)'}}>
            <span>{course.lessons} lecciones • {course.duration} de contenido total</span>
          </div>
          
          <div className="card" style={{padding: 0, overflow: 'hidden'}}>
            {course.curriculum && course.curriculum.length > 0 ? (
              course.curriculum.map((lesson, i) => (
                <div key={lesson.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                  padding: 'var(--space-4) var(--space-6)', 
                  borderBottom: i < course.curriculum.length - 1 ? '1px solid var(--color-border)' : 'none',
                  background: i % 2 === 0 ? 'transparent' : 'var(--color-muted)'
                }}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 'var(--space-4)'}}>
                    {lesson.preview ? (
                      <PlayCircle size={20} className="text-primary" />
                    ) : (
                      <Lock size={20} className="text-fg-subtle" />
                    )}
                    <span style={{fontWeight: 500}}>{lesson.title}</span>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 'var(--space-4)'}}>
                    {lesson.preview && <span className="badge badge-primary">Vista previa</span>}
                    <span style={{color: 'var(--color-fg-muted)', fontSize: 'var(--text-sm)', minWidth: 45, textAlign: 'right'}}>{lesson.duration}</span>
                  </div>
                </div>
              ))
            ) : (
               <div style={{padding: 'var(--space-6)', textAlign: 'center', color: 'var(--color-fg-muted)'}}>
                 El currículum se cargará pronto.
               </div>
            )}
          </div>
        </div>

        {/* Sidebar (Sticky) */}
        <div className="course-sidebar">
          <div className="card card-glow" style={{position: 'sticky', top: 'calc(var(--topbar-height) + var(--space-6))', padding: 'var(--space-1)'}}>
            <div style={{height: 200, background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', borderRadius: 'calc(var(--radius-lg) - 2px)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', cursor: 'pointer', marginBottom: 'var(--space-4)'}}>
              <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)'}}></div>
              <PlayCircle size={64} style={{color: 'white', position: 'relative', zIndex: 1}} />
              <div style={{position: 'absolute', bottom: 'var(--space-3)', width: '100%', textAlign: 'center', color: 'white', fontWeight: 600, zIndex: 1}}>Ver video de introducción</div>
            </div>
            
            <div style={{padding: '0 var(--space-5) var(--space-5)'}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 'var(--space-3)', marginBottom: 'var(--space-4)'}}>
                <span style={{fontSize: 'var(--text-4xl)', fontWeight: 700}}>{course.price === 0 ? 'Gratis' : `$${course.price}`}</span>
                {course.originalPrice && <span style={{fontSize: 'var(--text-lg)', color: 'var(--color-fg-subtle)', textDecoration: 'line-through'}}>${course.originalPrice}</span>}
              </div>
              
              <button className="btn btn-primary btn-lg" style={{width: '100%', marginBottom: 'var(--space-3)'}}>
                {course.price === 0 ? 'Inscribirse Gratis' : 'Comprar Curso'}
              </button>
              <button className="btn btn-outline" style={{width: '100%', marginBottom: 'var(--space-6)'}}>
                Añadir al carrito
              </button>
              
              <div style={{fontSize: 'var(--text-xs)', textAlign: 'center', color: 'var(--color-fg-muted)', marginBottom: 'var(--space-6)'}}>
                Garantía de devolución de 7 días.
              </div>
              
              <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--space-3)'}}>
                <h4 style={{fontSize: 'var(--text-sm)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-fg-muted)', letterSpacing: '0.05em'}}>Este curso incluye:</h4>
                <div style={{display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-sm)'}}><PlayCircle size={16} className="text-primary"/> {course.duration} de video bajo demanda</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-sm)'}}><Zap size={16} className="text-primary"/> Acceso de por vida</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-sm)'}}><GraduationCap size={16} className="text-primary"/> Certificado de finalización</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .course-detail-layout {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: var(--space-8);
          padding: 0 var(--space-6);
        }
        
        .text-fg-subtle { color: var(--color-fg-subtle); }
        
        @media (max-width: 1024px) {
          .course-detail-layout {
            grid-template-columns: 1fr;
          }
          .course-sidebar {
            order: -1;
          }
          .course-sidebar > .card {
            position: static !important;
          }
        }
      `}</style>
    </div>
  )
}
