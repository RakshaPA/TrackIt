import React, { useState } from 'react'
import { getApi } from '../services/api'

export default function TicketForm({ token, onSuccess }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const api = getApi(token)

  const submit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      await api.post('/tickets/', { title, description, priority })
      setTitle('')
      setDescription('')
      setPriority('medium')
      setError('')
      if (onSuccess) onSuccess()
    } catch (err) {
      setError('Failed to create ticket')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="ticket-form">
      <h3>Create New Ticket</h3>
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Brief description of the issue"
          required
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Detailed description (optional)"
          disabled={loading}
          rows="4"
        />
      </div>

      <div className="form-group">
        <label>Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          disabled={loading}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </div>

      <button type="submit" disabled={loading} className="btn-primary">
        {loading ? 'Creating...' : 'Create Ticket'}
      </button>
    </form>
  )
}
