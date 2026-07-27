import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, BookOpen, DollarSign, Activity, TrendingUp, MoreVertical, ArrowUpRight } from 'lucide-react'
import { analytics } from '../../../data/mockData'

export default function AdminDashboard() {
  return (
    <>
      <div className="page-header flex justify-between items-end">
        <div>
          <h1 className="page-title">Centro de Comando LMS</h1>
          <p className="page-subtitle">Métricas globales y estado de la plataforma B2C.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-outline">Exportar Reporte</button>
        </div>
      </div>

      <div className="grid grid-4 mb-8">
        <div className="stat-card border border-border">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Usuarios Totales</div>
              <div className="stat-card-value">{analytics.totalUsers.toLocaleString()}</div>
            </div>
            <div className="stat-card-icon bg-primary-light text-primary"><Users size={20} /></div>
          </div>
          <div className="mt-4 text-xs font-semibold text-success flex items-center gap-1">
            <TrendingUp size={12} /> +124 esta semana
          </div>
        </div>
        <div className="stat-card border border-border">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Ingresos del Mes</div>
              <div className="stat-card-value">${(analytics.revenueHistory[6].b2c).toLocaleString()}</div>
            </div>
            <div className="stat-card-icon bg-success-light text-success"><DollarSign size={20} /></div>
          </div>
          <div className="mt-4 text-xs font-semibold text-success flex items-center gap-1">
            <TrendingUp size={12} /> +9.8% vs mes anterior
          </div>
        </div>
        <div className="stat-card border border-border">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Cursos Activos</div>
              <div className="stat-card-value">54</div>
            </div>
            <div className="stat-card-icon bg-accent-light text-accent"><BookOpen size={20} /></div>
          </div>
        </div>
        <div className="stat-card border border-border">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Tasa de Finalización</div>
              <div className="stat-card-value">{analytics.courseCompletionRate}%</div>
            </div>
            <div className="stat-card-icon bg-info-light text-info"><Activity size={20} /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-2" style={{gap: 'var(--space-6)'}}>
        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Cursos más populares</h2>
            <Link to="/admin/courses" className="text-sm text-primary font-semibold">Ver todos</Link>
          </div>
          
          <div className="flex-col gap-4">
            {[
              { title: 'No-Code con Bubble.io', students: 1243, revenue: 45000, trend: '+15%' },
              { title: 'Automatización con Make', students: 876, revenue: 28000, trend: '+8%' },
              { title: 'Webflow Profesional', students: 523, revenue: 18500, trend: '+5%' },
            ].map((course, i) => (
              <div key={i} className="flex justify-between items-center p-3 hover:bg-muted rounded-md transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-xs">
                    {i+1}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{course.title}</div>
                    <div className="text-xs text-fg-muted">{course.students} estudiantes activos</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm">${course.revenue.toLocaleString()}</div>
                  <div className="text-xs text-success font-semibold">{course.trend}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Registros Recientes</h2>
            <button className="btn-icon btn-ghost"><MoreVertical size={16} /></button>
          </div>
          
          <div className="flex-col gap-3">
            {[
              { name: 'Carlos Mendoza', email: 'carlos@ejemplo.com', plan: 'Pro', time: 'Hace 5 min' },
              { name: 'Laura Gómez', email: 'laura@empresa.com', plan: 'Básico', time: 'Hace 12 min' },
              { name: 'Miguel Torres', email: 'miguel@design.co', plan: 'Pro', time: 'Hace 45 min' },
              { name: 'Sofía Ruiz', email: 'sofia@startup.io', plan: 'Pro', time: 'Hace 1 hora' },
            ].map((user, i) => (
              <div key={i} className="flex justify-between items-center p-2 border-b border-border pb-3">
                <div className="flex items-center gap-3">
                  <div className="avatar avatar-sm">{user.name.substring(0, 2).toUpperCase()}</div>
                  <div>
                    <div className="font-bold text-sm">{user.name}</div>
                    <div className="text-xs text-fg-muted">{user.email}</div>
                  </div>
                </div>
                <div className="text-right flex items-center gap-4">
                  <span className={`badge ${user.plan === 'Pro' ? 'badge-primary' : 'bg-muted'}`}>{user.plan}</span>
                  <div className="text-xs text-fg-subtle w-16">{user.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        .text-lg { font-size: var(--text-lg); }
        .text-sm { font-size: var(--text-sm); }
        .text-xs { font-size: var(--text-xs); }
        .font-bold { font-weight: 700; }
        .font-semibold { font-weight: 600; }
        .text-primary { color: var(--color-primary); }
        .text-accent { color: var(--color-accent); }
        .text-info { color: var(--color-info); }
        .text-success { color: var(--color-success); }
        .text-fg-muted { color: var(--color-fg-muted); }
        .text-fg-subtle { color: var(--color-fg-subtle); }
        .text-white { color: white; }
        
        .bg-primary-light { background: var(--color-primary-light); }
        .bg-accent-light { background: var(--color-accent-light); }
        .bg-info-light { background: var(--color-info-light); }
        .bg-success-light { background: rgba(34, 197, 94, 0.1); }
        .bg-muted { background: var(--color-muted); }
        
        .bg-gradient-to-br { background: linear-gradient(to bottom right, var(--color-primary), var(--color-accent)); }
        
        .border-border { border-color: var(--color-border); }
        .border-b { border-bottom: 1px solid var(--color-border); }
        
        .text-right { text-align: right; }
        .w-10 { width: 40px; }
        .h-10 { height: 40px; }
        .w-16 { width: 64px; }
        .p-2 { padding: var(--space-2); }
        .p-3 { padding: var(--space-3); }
        .pb-3 { padding-bottom: var(--space-3); }
        
        .rounded { border-radius: var(--radius-sm); }
        .rounded-md { border-radius: var(--radius-md); }
        
        .hover\\:bg-muted:hover { background: var(--color-muted); }
        .transition-colors { transition: background-color var(--duration-fast); }
      `}</style>
    </>
  )
}
