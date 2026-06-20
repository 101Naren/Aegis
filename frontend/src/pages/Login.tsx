import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authApi } from '../api/auth'
import { useAuth } from '../context/AuthContext'

const P = '#4F46E5'
const MUTED = '#6B7280'
const BORDER = '#E5E7EB'
const TEXT = '#111827'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [form, setForm] = useState({ username: '', password: '', remember: false })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!form.username || !form.password) {
      setError('Please fill in all fields.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const data = await authApi.login({ username: form.username, password: form.password })
      login(data.token, data.user)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#F5F6FA', padding: '2rem 1rem', fontFamily: "'Work Sans', sans-serif" }}>

      {/* Logo */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: '#EEF2FF', border: `1.5px solid ${P}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L3 7v5c0 5.25 3.8 10.15 9 11.35C17.2 22.15 21 17.25 21 12V7L12 2z" fill={P} />
            <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: TEXT, margin: 0 }}>Aegis</h1>
        <p style={{ fontSize: 13, color: MUTED, margin: '4px 0 0', textAlign: 'center' }}>Enterprise-grade security for your digital assets</p>
      </div>

      {/* Card */}
      <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${BORDER}`, padding: '2rem', width: '100%', maxWidth: 420 }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: TEXT, margin: '0 0 4px' }}>Sign in</h2>
        <p style={{ fontSize: 13, color: MUTED, margin: '0 0 1.5rem' }}>Welcome back — enter your credentials to continue.</p>

        {/* Username */}
        <label style={{ display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', color: MUTED, textTransform: 'uppercase', marginBottom: 6 }}>Username</label>
        <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
          <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: MUTED, display: 'flex' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
          </span>
          <input
            type="text"
            placeholder="Enter your username"
            value={form.username}
            onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px 10px 38px', borderRadius: 8, border: `1px solid ${BORDER}`, fontSize: 14, color: TEXT, background: '#FAFAFA', outline: 'none', fontFamily: 'inherit' }}
          />
        </div>

        {/* Password */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', color: MUTED, textTransform: 'uppercase' }}>Password</label>
          <button style={{ background: 'none', border: 'none', color: P, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 500 }}>Forgot password?</button>
        </div>
        <div style={{ position: 'relative', marginBottom: '1rem' }}>
          <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: MUTED, display: 'flex' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
          </span>
          <input
            type={showPass ? 'text' : 'password'}
            placeholder="••••••••"
            value={form.password}
            onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            style={{ width: '100%', boxSizing: 'border-box', padding: '10px 38px 10px 38px', borderRadius: 8, border: `1px solid ${BORDER}`, fontSize: 14, color: TEXT, background: '#FAFAFA', outline: 'none', fontFamily: 'inherit' }}
          />
          <button onClick={() => setShowPass(s => !s)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: MUTED, display: 'flex', padding: 0 }}>
            {showPass
              ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
              : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
            }
          </button>
        </div>

        {error && <p style={{ fontSize: 12, color: '#DC2626', margin: '0 0 1rem' }}>{error}</p>}

        {/* Remember me */}
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: TEXT, marginBottom: '1.5rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={form.remember} onChange={e => setForm(f => ({ ...f, remember: e.target.checked }))} style={{ accentColor: P }} />
          Remember me on this device
        </label>

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{ width: '100%', padding: '11px 0', borderRadius: 8, background: loading ? '#3730A3' : P, color: '#fff', fontSize: 14, fontWeight: 600, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}
        >
          {loading ? 'Signing in…' : 'Sign In →'}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '1.25rem 0', color: MUTED, fontSize: 12 }}>
          <div style={{ flex: 1, height: 1, background: BORDER }} />
          or continue with
          <div style={{ flex: 1, height: 1, background: BORDER }} />
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          {['SSO', 'Auth Key'].map(label => (
            <button key={label} style={{ flex: 1, padding: '9px 0', borderRadius: 8, background: '#fff', border: `1px solid ${BORDER}`, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', color: TEXT }}>
              {label}
            </button>
          ))}
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: 13, color: MUTED }}>
          New to the platform?{' '}
          <Link to="/register" style={{ color: P, fontWeight: 500, textDecoration: 'none' }}>Create an Aegis account</Link>
        </p>
      </div>

      {/* Security badges */}
      <div style={{ display: 'flex', gap: 24, marginTop: '1.25rem', fontSize: 12, color: MUTED }}>
        <span>🔒 AES-256 Encrypted</span>
        <span>✓ ISO 27001 Ready</span>
      </div>
    </div>
  )
}
