import { useState } from 'react'
import { Ticket, Search, Filter, Plus, MessageSquare, Clock, AlertCircle, CheckCircle2 } from 'lucide-react'
import { tickets } from '../../../data/mockData'

export default function EnterpriseTickets() {
  const [activeTab, setActiveTab] = useState('all')

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'critical': return 'badge-destructive'
      case 'high': return 'badge-warning'
      case 'medium': return 'badge-primary'
      default: return 'bg-muted'
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'open': return <AlertCircle size={16} className="text-warning" />
      case 'in_progress': return <Clock size={16} className="text-primary" />
      case 'resolved': return <CheckCircle2 size={16} className="text-success" />
      default: return <Ticket size={16} />
    }
  }

  return (
    <>
      <div className="page-header flex justify-between items-end">
        <div>
          <h1 className="page-title">Soporte y Tickets</h1>
          <p className="page-subtitle">Gestiona tus consultas y solicitudes de soporte técnico.</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Nuevo Ticket</button>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="p-4 border-b border-border bg-muted flex justify-between items-center flex-wrap gap-4">
          <div className="tabs" style={{border: 'none', margin: 0}}>
            <button className={`tab ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>Todos</button>
            <button className={`tab ${activeTab === 'open' ? 'active' : ''}`} onClick={() => setActiveTab('open')}>Abiertos</button>
            <button className={`tab ${activeTab === 'resolved' ? 'active' : ''}`} onClick={() => setActiveTab('resolved')}>Resueltos</button>
          </div>
          
          <div className="flex gap-2">
            <div className="topbar-search" style={{margin: 0}}>
              <Search size={16} className="input-icon" style={{left: 'var(--space-3)'}} />
              <input type="text" placeholder="Buscar ticket..." className="input input-with-icon input-sm" style={{borderRadius: 'var(--radius-full)'}} />
            </div>
            <button className="btn btn-outline btn-icon"><Filter size={16} /></button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table w-full">
            <thead>
              <tr>
                <th className="text-left text-xs text-fg-muted uppercase p-4">ID & Asunto</th>
                <th className="text-left text-xs text-fg-muted uppercase p-4">Estado</th>
                <th className="text-center text-xs text-fg-muted uppercase p-4">Prioridad</th>
                <th className="text-left text-xs text-fg-muted uppercase p-4">Asignado a</th>
                <th className="text-right text-xs text-fg-muted uppercase p-4">Actualizado</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(ticket => (
                <tr key={ticket.id} className="border-t border-border hover:bg-muted transition-colors cursor-pointer">
                  <td className="p-4">
                    <div className="font-bold text-sm mb-1">{ticket.subject}</div>
                    <div className="text-xs text-fg-muted">#{ticket.id.toUpperCase()}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      {getStatusIcon(ticket.status)}
                      {ticket.status === 'open' ? 'Abierto' : ticket.status === 'in_progress' ? 'En proceso' : 'Resuelto'}
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`badge ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    {ticket.assignee ? (
                      <div className="flex items-center gap-2">
                        <div className="avatar avatar-sm">{ticket.assignee.substring(0,2).toUpperCase()}</div>
                        <span className="text-sm">{ticket.assignee}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-fg-muted italic">Sin asignar</span>
                    )}
                  </td>
                  <td className="p-4 text-right text-sm text-fg-muted">
                    {ticket.created}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
