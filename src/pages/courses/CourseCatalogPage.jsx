import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Star, Clock, Users, ChevronRight, PlayCircle } from 'lucide-react'
import { courses, categories } from '../../data/mockData'

export default function CourseCatalogPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase()) || 
                          course.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'all' || course.category.toLowerCase() === activeCategory.toLowerCase()
    return matchesSearch && matchesCategory && course.published
  })

  return (
    <div className="page" style={{maxWidth: 'var(--max-width)'}}>
      <div className="page-header text-center" style={{padding: 'var(--space-8) 0', marginBottom: 'var(--space-10)'}}>
        <div className="badge badge-primary mb-4" style={{margin: '0 auto'}}>Catálogo Premium</div>
        <h1 className="page-title" style={{fontSize: 'var(--text-5xl)'}}>Potencia tu carrera sin código</h1>
        <p className="page-subtitle" style={{maxWidth: 600, margin: 'var(--space-4) auto 0'}}>
          Explora nuestra colección de cursos diseñados para convertirte en un experto No-Code. Desde fundamentos hasta aplicaciones empresariales.
        </p>
        
        <div className="topbar-search" style={{maxWidth: 600, margin: 'var(--space-8) auto 0'}}>
          <Search size={20} className="input-icon" style={{left: 'var(--space-4)', color: 'var(--color-primary)'}} />
          <input 
            type="text" 
            placeholder="¿Qué quieres aprender hoy? (ej. Bubble, Zapier, Webflow)" 
            className="input input-with-icon" 
            style={{borderRadius: 'var(--radius-full)', height: 56, fontSize: 'var(--text-lg)', paddingLeft: 'var(--space-12)'}}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="tabs mb-8" style={{justifyContent: 'center', borderBottom: 'none', flexWrap: 'wrap', gap: 'var(--space-3)'}}>
        <button 
          className={`btn ${activeCategory === 'all' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveCategory('all')}
          style={{borderRadius: 'var(--radius-full)'}}
        >
          Todos los cursos
        </button>
        {categories.map(cat => (
          <button 
            key={cat.id}
            className={`btn ${activeCategory === cat.name.toLowerCase() ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveCategory(cat.name.toLowerCase())}
            style={{borderRadius: 'var(--radius-full)'}}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-auto-fill" style={{gap: 'var(--space-8)'}}>
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course, index) => (
            <Link to={`/courses/${course.slug}`} key={course.id} className="card card-interactive course-card animate-fade-in-up" style={{animationDelay: `${index * 0.05}s`, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
              <div className="course-image" style={{height: 180, background: 'linear-gradient(135deg, var(--color-muted), var(--color-surface))', position: 'relative'}}>
                {course.bestseller && (
                  <div className="badge badge-warning" style={{position: 'absolute', top: 'var(--space-3)', left: 'var(--space-3)', zIndex: 10, boxShadow: 'var(--shadow-md)'}}>
                    Bestseller
                  </div>
                )}
                {/* Placeholder para la imagen del curso */}
                <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', opacity: 0.2}}>
                  <PlayCircle size={64} />
                </div>
              </div>
              
              <div style={{padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', flex: 1}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-2)'}}>
                  <span style={{fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase'}}>{course.category}</span>
                  <div className="stars" style={{gap: 4}}>
                    <Star size={14} className="star filled" />
                    <span style={{fontSize: 'var(--text-xs)', fontWeight: 600}}>{course.rating}</span>
                    <span style={{fontSize: 'var(--text-xs)', color: 'var(--color-fg-muted)'}}>({course.reviews})</span>
                  </div>
                </div>
                
                <h3 style={{fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-2)', lineHeight: 1.3}}>{title_trunc(course.title)}</h3>
                <p style={{fontSize: 'var(--text-sm)', color: 'var(--color-fg-muted)', marginBottom: 'var(--space-4)', flex: 1}}>{course.shortDescription}</p>
                
                <div style={{display: 'flex', gap: 'var(--space-4)', color: 'var(--color-fg-subtle)', fontSize: 'var(--text-xs)', marginBottom: 'var(--space-4)'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 4}}><Clock size={14} /> {course.duration}</div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 4}}><Users size={14} /> {course.students}</div>
                </div>
                
                <div style={{borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 'var(--space-2)'}}>
                    <div className="avatar avatar-sm"><img src={`https://i.pravatar.cc/150?u=${course.instructor.name}`} alt="" /></div>
                    <span style={{fontSize: 'var(--text-xs)', fontWeight: 500}}>{course.instructor.name}</span>
                  </div>
                  <div style={{fontSize: 'var(--text-lg)', fontWeight: 700}}>
                    {course.price === 0 ? <span className="text-success">Gratis</span> : `$${course.price}`}
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="empty-state" style={{gridColumn: '1 / -1'}}>
            <div className="empty-state-icon"><Search size={32} /></div>
            <h3 className="empty-state-title">No se encontraron cursos</h3>
            <p className="empty-state-text">Intenta con otros términos de búsqueda o selecciona otra categoría.</p>
            <button className="btn btn-outline mt-4" onClick={() => {setSearch(''); setActiveCategory('all')}}>Limpiar filtros</button>
          </div>
        )}
      </div>
    </div>
  )
}

function title_trunc(str) {
  return str.length > 55 ? str.substring(0, 55) + '...' : str;
}
