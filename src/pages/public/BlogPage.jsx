import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Calendar, Clock, User, ChevronRight, ArrowRight } from 'lucide-react'
import { blogPosts } from '../../data/mockData'

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const categories = ['Todos', 'No-Code', 'Automatización', 'Diseño', 'Tendencias', 'Caso de Éxito']
  
  const featuredPost = blogPosts.find(p => p.featured)
  const regularPosts = blogPosts.filter(p => !p.featured)

  return (
    <div className="page" style={{maxWidth: 'var(--max-width)', padding: 'var(--space-8) 0'}}>
      <div className="page-header text-center" style={{marginBottom: 'var(--space-10)'}}>
        <div className="badge badge-primary mb-4" style={{margin: '0 auto'}}>Recursos y Noticias</div>
        <h1 className="page-title" style={{fontSize: 'var(--text-5xl)'}}>El Blog de Aprende-Code</h1>
        <p className="page-subtitle" style={{maxWidth: 600, margin: 'var(--space-4) auto 0'}}>
          Artículos, tutoriales y casos de éxito sobre el ecosistema No-Code y automatización.
        </p>
      </div>

      {/* Featured Post */}
      {featuredPost && (
        <div className="card p-0 overflow-hidden mb-12 animate-fade-in-up">
          <div className="grid grid-2" style={{gap: 0}}>
            <div className="bg-muted flex items-center justify-center p-8" style={{minHeight: 300, background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-accent-light))'}}>
              <div className="text-4xl text-primary font-bold opacity-20">Aprende-Code Blog</div>
            </div>
            <div className="p-8 flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="badge badge-primary">{featuredPost.category}</span>
                <span className="text-xs text-fg-muted flex items-center gap-1"><Calendar size={12}/> {featuredPost.date}</span>
                <span className="text-xs text-fg-muted flex items-center gap-1"><Clock size={12}/> {featuredPost.readTime}</span>
              </div>
              <h2 className="text-3xl font-bold mb-4 leading-tight">{featuredPost.title}</h2>
              <p className="text-fg-muted mb-6 line-clamp-3 text-lg">{featuredPost.excerpt}</p>
              
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <div className="avatar avatar-sm"><img src={`https://i.pravatar.cc/150?u=${featuredPost.author}`} alt=""/></div>
                  <span className="text-sm font-semibold">{featuredPost.author}</span>
                </div>
                <Link to={`/blog/${featuredPost.id}`} className="btn btn-ghost text-primary">Leer artículo <ArrowRight size={16}/></Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters & Search */}
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div className="tabs" style={{border: 'none', margin: 0}}>
          {categories.map(cat => (
            <button 
              key={cat}
              className={`btn ${activeCategory === cat.toLowerCase() || (cat==='Todos' && activeCategory==='all') ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              style={{borderRadius: 'var(--radius-full)'}}
              onClick={() => setActiveCategory(cat === 'Todos' ? 'all' : cat.toLowerCase())}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="topbar-search" style={{margin: 0}}>
          <Search size={16} className="input-icon" style={{left: 'var(--space-3)'}} />
          <input type="text" placeholder="Buscar artículos..." className="input input-with-icon" style={{borderRadius: 'var(--radius-full)'}} />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-3" style={{gap: 'var(--space-8)'}}>
        {regularPosts.map((post, i) => (
          <div key={post.id} className="card card-interactive p-0 overflow-hidden flex-col animate-fade-in-up" style={{animationDelay: `${i * 0.1}s`}}>
            <div className="bg-muted" style={{height: 180, background: 'linear-gradient(135deg, var(--color-surface), var(--color-border))'}}></div>
            <div className="p-5 flex-col flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold text-primary uppercase tracking-wider">{post.category}</span>
                <span className="text-fg-subtle">•</span>
                <span className="text-xs text-fg-muted">{post.readTime}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 leading-tight">{post.title}</h3>
              <p className="text-sm text-fg-muted mb-6 flex-1">{post.excerpt}</p>
              
              <div className="flex justify-between items-center border-t border-border pt-4 mt-auto">
                <div className="text-xs font-semibold text-fg-muted">{post.author}</div>
                <div className="text-xs text-fg-subtle">{post.date}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .text-3xl { font-size: 1.875rem; }
        .text-xl { font-size: var(--text-xl); }
        .text-lg { font-size: var(--text-lg); }
        .text-sm { font-size: var(--text-sm); }
        .text-xs { font-size: var(--text-xs); }
        .font-bold { font-weight: 700; }
        .font-semibold { font-weight: 600; }
        .text-primary { color: var(--color-primary); }
        .text-fg-muted { color: var(--color-fg-muted); }
        .text-fg-subtle { color: var(--color-fg-subtle); }
        
        .leading-tight { line-height: 1.25; }
        .uppercase { text-transform: uppercase; }
        .tracking-wider { letter-spacing: 0.05em; }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;  
          overflow: hidden;
        }
        
        .p-0 { padding: 0; }
        .p-5 { padding: var(--space-5); }
        .p-8 { padding: var(--space-8); }
        .pt-4 { padding-top: var(--space-4); }
        .mb-3 { margin-bottom: var(--space-3); }
        .mb-4 { margin-bottom: var(--space-4); }
        .mb-6 { margin-bottom: var(--space-6); }
        .mb-8 { margin-bottom: var(--space-8); }
        .mb-12 { margin-bottom: calc(var(--space-12) * 1); }
        .mt-auto { margin-top: auto; }
        
        .overflow-hidden { overflow: hidden; }
        .flex-1 { flex: 1; }
        
        .bg-muted { background: var(--color-muted); }
        .border-t { border-top: 1px solid var(--color-border); }
        .border-border { border-color: var(--color-border); }
        
        @media (max-width: 1024px) {
          .grid-2 { grid-template-columns: 1fr; }
          .mb-12 > .grid-2 > div:first-child { height: 200px; min-height: auto; }
        }
      `}</style>
    </div>
  )
}
