import { useState } from 'react'
import { getSession, getUsers } from '../auth'

export default function ProfileTab() {
  const session = getSession()
  const users = getUsers()
  const stored = users.find((u) => u.email === session?.email) || {}

  const [name, setName] = useState(stored.name || session?.name || '')
  const [job, setJob] = useState(stored.job || '')
  const [location, setLocation] = useState(stored.location || '')
  const [interests, setInterests] = useState(stored.interests || '')
  const [avatar, setAvatar] = useState(stored.avatar || '')
  const [savedMessage, setSavedMessage] = useState('')

  function handlePhoto(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => setAvatar(reader.result)
    reader.readAsDataURL(file)
  }

  function handleSave(e) {
    e.preventDefault()
    const updatedUsers = users.map((u) =>
      u.email === session?.email
        ? { ...u, name, job, location, interests, avatar }
        : u
    )
    localStorage.setItem('envairon_users', JSON.stringify(updatedUsers))
    localStorage.setItem('envairon_session', JSON.stringify({ ...session, name, avatar }))
    setSavedMessage('Profile updated successfully.')
  }

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <h1 className="page-title">Your Profile</h1>
      <p className="page-subtitle">Manage your ENV-AI-RON account details and interests</p>

      <div style={{
        background: 'white',
        border: '1px solid #d6e6dc',
        borderRadius: 20,
        padding: 32,
        boxShadow: '0 12px 32px rgba(13, 59, 34, 0.08)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginBottom: 28 }}>
          <div style={{
            width: 84,
            height: 84,
            borderRadius: '50%',
            background: '#1b5e3a',
            color: 'white',
            fontSize: 32,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            border: '3px solid #e8f5ee'
          }}>
            {avatar ? (
              <img src={avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              (name || 'U').charAt(0).toUpperCase()
            )}
          </div>

          <div>
            <h2 style={{ margin: 0, color: '#1b5e3a', fontSize: 22 }}>{name || 'User'}</h2>
            <p style={{ margin: '4px 0 10px 0', color: '#55665d', fontSize: 14 }}>{session?.email || 'No email'}</p>
            <label style={{
              display: 'inline-block',
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid #1b5e3a',
              color: '#1b5e3a',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer'
            }}>
              Upload Photo
              <input type="file" accept="image/*" onChange={handlePhoto} style={{ display: 'none' }} />
            </label>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#333', marginBottom: 6 }}>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid #cbd8d0', fontSize: 15, boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#333', marginBottom: 6 }}>Job / Role</label>
            <input
              type="text"
              value={job}
              onChange={(e) => setJob(e.target.value)}
              placeholder="e.g., Urban Planner, Student, Agribusiness Founder"
              style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid #cbd8d0', fontSize: 15, boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#333', marginBottom: 6 }}>Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Abuja, Nigeria"
              style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid #cbd8d0', fontSize: 15, boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#333', marginBottom: 6 }}>Interests</label>
            <input
              type="text"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="e.g., Urban forestry, Climate education, Beekeeping"
              style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid #cbd8d0', fontSize: 15, boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#333', marginBottom: 6 }}>Email (read-only)</label>
            <input
              type="email"
              value={session?.email || ''}
              readOnly
              style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid #e0e7e3', background: '#f4f8f5', fontSize: 15, boxSizing: 'border-box', color: '#55665d' }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '12px 22px',
              borderRadius: 10,
              border: 'none',
              background: '#1b5e3a',
              color: 'white',
              fontWeight: 700,
              fontSize: 15,
              cursor: 'pointer'
            }}
          >
            Save Changes
          </button>

          {savedMessage && (
            <p style={{ color: '#1b5e3a', fontWeight: 600, marginTop: 14 }}>{savedMessage}</p>
          )}
        </form>
      </div>
    </div>
  )
}
