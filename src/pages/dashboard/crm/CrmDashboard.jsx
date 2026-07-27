import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutDashboard, Users, TrendingUp, Filter, Search, MoreVertical, Briefcase, DollarSign, Activity } from 'lucide-react'
import { analytics, enterprises, quotes } from '../../../data/mockData'

export default function CrmDashboard() {
  return (
    <>
      <div className="page-header flex justify-between items-end">
        <div>
          <h1 className="page-title">CRM & Ventas B2B</h1>
          <p className="page-subtitle">Resumen ejecutivo y pipeline de ventas corporativas.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-outline"><Filter size={16} /> Filtros</button>
          <button className="btn btn-primary">Nueva Cotización</button>
        </div>
      </div>

      <div className="grid grid-4 mb-8">
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">MRR B2B</div>
              <div className="stat-card-value">${analytics.mrr.toLocaleString()}</div>
            </div>
            <div className="stat-card-icon bg-success-light text-success"><DollarSign size={20} /></div>
          </div>
          <div className="mt-4 text-xs font-semibold text-success flex items-center gap-1">
            <TrendingUp size={12} /> +12.5% este mes
          </div>
        </div>
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Clientes Activos</div>
              <div className="stat-card-value">{enterprises.length}</div>
            </div>
            <div className="stat-card-icon bg-primary-light text-primary"><Briefcase size={20} /></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Leads Calificados</div>
              <div className="stat-card-value">24</div>
            </div>
            <div className="stat-card-icon bg-warning-light text-warning"><Users size={20} /></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex justify-between items-start">
            <div>
              <div className="stat-card-label">Salud Promedio</div>
              <div className="stat-card-value">92/100</div>
            </div>
            <div className="stat-card-icon bg-info-light text-info"><Activity size={20} /></div>
          </div>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns: '1fr', gap: 'var(--space-6)'}}>
        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Pipeline de Cotizaciones</h2>
            <div className="topbar-search hide-mobile" style={{margin: 0}}>
              <Search size={16} className="input-icon" style={{left: 'var(--space-3)'}} />
              <input type="text" placeholder="Buscar..." className="input input-with-icon" style={{borderRadius: 'var(--radius-full)', padding: 'var(--space-2) var(--space-2) var(--space-2) var(--space-10)', minWidth: 250}} />
            </div>
          </div>

          <div className="table-responsive">
            <table className="table w-full">
              <thead>
                <tr>
                  <th className="text-left text-xs text-fg-muted uppercase p-3">Cliente</th>
                  <th className="text-left text-xs text-fg-muted uppercase p-3">Proyecto</th>
                  <th className="text-right text-xs text-fg-muted uppercase p-3">Monto</th>
                  <th className="text-center text-xs text-fg-muted uppercase p-3">Estado</th>
                  <th className="text-center text-xs text-fg-muted uppercase p-3">Vence</th>
                  <th className="text-right text-xs text-fg-muted uppercase p-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map(quote => (
                  <tr key={quote.id} className="border-t border-border hover:bg-muted transition-colors">
                    <td className="p-3 font-semibold">{quote.client}</td>
                    <td className="p-3">{quote.title}</td>
                    <td className="p-3 text-right font-semibold">${quote.amount.toLocaleString()}</td>
                    <td className="p-3 text-center">
                      <span className={`badge ${
                        quote.status === 'approved' ? 'badge-success' : 
                        quote.status === 'viewed' ? 'badge-warning' : 
                        'badge-info'
                      }`}>
                        {quote.status === 'approved' ? 'Aprobada' : quote.status === 'viewed' ? 'Vista' : 'Enviada'}
                      </span>
                    </td>
                    <td className="p-3 text-center text-sm text-fg-muted">{quote.validUntil}</td>
                    <td className="p-3 text-right">
                      <button className="btn-icon btn-ghost"><MoreVertical size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
        .text-warning { color: var(--color-warning); }
        .text-info { color: var(--color-info); }
        .text-success { color: var(--color-success); }
        .text-fg-muted { color: var(--color-fg-muted); }
        
        .bg-primary-light { background: var(--color-primary-light); }
        .bg-warning-light { background: var(--color-warning-light); }
        .bg-info-light { background: var(--color-info-light); }
        .bg-success-light { background: rgba(34, 197, 94, 0.1); }
        
        .uppercase { text-transform: uppercase; }
        .text-left { text-align: left; }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .w-full { width: 100%; }
        .p-3 { padding: var(--space-3); }
        
        .border-t { border-top: 1px solid var(--color-border); }
        .hover\\:bg-muted:hover { background: var(--color-muted); }
        .transition-colors { transition: background-color var(--duration-fast); }
      `}</style>
    </>
  )
}
