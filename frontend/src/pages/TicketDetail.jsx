import React, { useState } from 'react'
import { getApi } from '../services/api'

export default function TicketDetail({ ticket, token, onUpdate }) {
  const [data, setData] = useState(ticket)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const api = getApi(token)

  const changeStatus = async (newStatus) => {
    try {
      setLoading(true)
      const resp = await api.patch(`/tickets/${data.id}/`, { status: newStatus })
      setData(resp.data)
      if (onUpdate) onUpdate(resp.data)
      setError('')
    } catch (err) {
      setError('Failed to update status')
    } finally {
      setLoading(false)
    }
  }

  const getAvailableTransitions = () => {
    const transitions = {
      open: ['in_progress'],
      in_progress: ['code_review', 'open'],
      code_review: ['testing', 'in_progress'],
      testing: ['closed', 'reopened'],
      closed: ['reopened'],
      reopened: ['in_progress']
    }
    return transitions[data.status] || []
  }

  return (
    <div className="ticket-details">
      <div className="ticket-header">
        <h3>#{data.id} {data.title}</h3>
        <span className={`status-badge status-${data.status}`}>{data.status}</span>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="ticket-info">
        <div className="info-group">
          <label>Description</label>
          <p>{data.description || 'No description'}</p>
        </div>

        <div className="info-row">
          <div className="info-group">
            <label>Priority</label>
            <span className={`priority-badge priority-${data.priority}`}>{data.priority}</span>
          </div>
          <div className="info-group">
            <label>Reporter</label>
            <p>{data.reporter?.username || 'Unknown'}</p>
          </div>
          <div className="info-group">
            <label>Assignee</label>
            <p>{data.assignee?.username || 'Unassigned'}</p>
          </div>
        </div>

        <div className="info-group">
          <label>Created</label>
          <p>{new Date(data.created_at).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="status-actions">
        <label>Change Status:</label>
        <div className="button-group">
          {getAvailableTransitions().map((status) => (
            <button
              key={status}
              onClick={() => changeStatus(status)}
              disabled={loading}
              className="btn-secondary"
            >
              → {status.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {data.history && data.history.length > 0 && (
        <div className="history-section">
          <h4>Status History</h4>
          <ul className="history-list">
            {data.history.slice(0, 5).map((h) => (
              <li key={h.id}>
                <span className="history-date">{new Date(h.changed_at).toLocaleDateString()}</span>
                <span className="history-change">
                  {h.old_status} → {h.new_status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
