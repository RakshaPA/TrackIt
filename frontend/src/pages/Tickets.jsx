import React, { useEffect, useState } from 'react'
import { getApi } from '../services/api'
import TicketDetail from './TicketDetail'
import TicketForm from './TicketForm'

export default function Tickets({ token, user }) {
  const [tickets, setTickets] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('all')

  const api = getApi(token)

  useEffect(() => {
    loadTickets()
  }, [token])

  const loadTickets = async () => {
    try {
      setLoading(true)
      const resp = await api.get('/tickets/')
      setTickets(resp.data)
      setError('')
    } catch (err) {
      setError('Failed to load tickets')
    } finally {
      setLoading(false)
    }
  }

  const filteredTickets = tickets.filter((t) => {
    if (filter === 'all') return true
    return t.status === filter
  })

  return (
    <div className="tickets-container">
      <div className="tickets-header">
        <h2>Tickets</h2>
        <button
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Close' : 'New Ticket'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <TicketForm
          token={token}
          onSuccess={() => {
            setShowForm(false)
            loadTickets()
          }}
        />
      )}

      <div className="tickets-view">
        <div className="ticket-list">
          <div className="filter-buttons">
            {['all', 'open', 'in_progress', 'code_review', 'testing', 'closed'].map(
              (status) => (
                <button
                  key={status}
                  className={`filter-btn ${filter === status ? 'active' : ''}`}
                  onClick={() => setFilter(status)}
                >
                  {status.replace('_', ' ').toUpperCase()}
                </button>
              )
            )}
          </div>

          {loading ? (
            <div className="loading">Loading tickets...</div>
          ) : filteredTickets.length === 0 ? (
            <div className="empty">No tickets found</div>
          ) : (
            filteredTickets.map((t) => (
              <div
                key={t.id}
                className={`ticket-row ${selected?.id === t.id ? 'active' : ''}`}
                onClick={() => setSelected(t)}
              >
                <div className="ticket-title">#{t.id} {t.title}</div>
                <div className="ticket-meta">
                  <span className={`status-badge status-${t.status}`}>{t.status}</span>
                  <span className={`priority-badge priority-${t.priority}`}>{t.priority}</span>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="ticket-detail">
          {selected ? (
            <TicketDetail
              ticket={selected}
              token={token}
              onUpdate={(updated) => {
                setSelected(updated)
                loadTickets()
              }}
            />
          ) : (
            <div className="empty">Select a ticket to view details</div>
          )}
        </div>
      </div>
    </div>
  )
}
