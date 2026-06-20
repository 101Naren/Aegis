import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authApi } from '../api/auth'
import { useAuth } from '../context/AuthContext'

const P = '#4F46E5'
const MUTED = '#6B7280'
const BORDER = '#E5E7EB'
const TEXT = '#111827'

export default function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [form, setForm] = useState({ full_name: '', email: '', username: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.full_name.trim()) errs.full_name = 'Full name is required.'
    if (!form.email.includes('@')) errs.email = 'Enter a valid work email.'
    if (!form.username.trim()) errs.username = 'Username is required.'
    if (form.password.length < 8 || !/\d/.test(form.password))
      errs.password = 'Min. 8 characters with at least one number.'
    if (!agreed) errs.agreed = 'You must agree to the Terms of Service.'
    return errs
  }

  const handleSubmit = async () => {
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setServerError('')
    setLoading(true)
    try {
      const data = await authApi.register(form)
      login(data.token, data.user)
      navigate('/dashboard')
    } catch (err: any) {
      setServerError(err.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = (id: string) => ({
    width: '100%',
    boxSizing: 'border-box' as const,
    padding: '10px 12px 10px 38px',
    borderRadius: 8,
    border: `1px solid ${errors[id] ? '#DC2626' : BORDER}`,
    fontSize: 14,
    color: TEXT,
    background: '#FAFAFA',
    outline: 'none',
    fontFamily: 'inherit',
  })

  const features = [
    { icon: '🔒', title: 'Secure Encryption', desc: 'Military-grade AES-256 protection.' },
    { icon: '⚡', title: 'Fast Sync', desc: 'Real-time delta synchronization.' },
    { icon: '📊', title: 'Insights', desc: 'Predictive behavioral analytics.' },
    { icon: '🔗', title: 'Open API', desc: 'Robust integration ecosystem.' },
  ]

  const UserIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  )
  const MailIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
  )
  const LockIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  )

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: "'Work Sans', sans-serif" }}>
      {/* Left panel */}
      <div style={{ width: 340, minWidth: 280, background: P, padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: '#fff', flexShrink: 0 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 7v5c0 5.25 3.8 10.15 9 11.35C17.2 22.15 21 17.25 21 12V7L12 2z" fill="#fff" />
              <path d="M9 12l2 2 4-4" stroke={P} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Aegis
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.25, marginBottom: '1rem' }}>
            Elevate your enterprise workflow.
          </div>
          <div style={{ fontSize: 14, opacity: 0.8, lineHeight: 1.6 }}>
            Join the next generation of collaborative project management and data integrity.
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {features.map(f => (
            <div key={f.title} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 10, padding: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 4 }}>
                {f.icon} {f.title}
              </div>
              <div style={{ fontSize: 12, opacity: 0.85, lineHeight: 1.4 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: '#FAFAFA', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px', color: TEXT }}>Create Account</h2>
          <p style={{ fontSize: 13, color: MUTED, margin: '0 0 1rem' }}>Enter your details to start building your workspace.</p>

          {/* Step dots */}
          <div style={{ display: 'flex', gap: 6, marginBottom: '1.5rem' }}>
            {[true, false, false].map((active, i) => (
              <div key={i} style={{ width: active ? 24 : 8, height: 8, borderRadius: 4, background: active ? P : BORDER, transition: 'width 0.2s' }} />
            ))}
          </div>

          {serverError && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#DC2626', marginBottom: '1rem' }}>
              {serverError}
            </div>
          )}

          {/* Full Name */}
          <label style={{ display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', color: MUTED, textTransform: 'uppercase', marginBottom: 6 }}>Full Name</label>
          <div style={{ position: 'relative', marginBottom: errors.full_name ? 4 : '1.1rem' }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: MUTED, display: 'flex' }}><UserIcon /></span>
            <input type="text" placeholder="John Doe" value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} style={inputStyle('full_name')} />
          </div>
          {errors.full_name && <p style={{ fontSize: 12, color: '#DC2626', margin: '0 0 0.8rem' }}>{errors.full_name}</p>}

          {/* Email */}
          <label style={{ display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', color: MUTED, textTransform: 'uppercase', marginBottom: 6 }}>Work Email</label>
          <div style={{ position: 'relative', marginBottom: errors.email ? 4 : '1.1rem' }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: MUTED, display: 'flex' }}><MailIcon /></span>
            <input type="email" placeholder="john@aegis.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} style={inputStyle('email')} />
          </div>
          {errors.email && <p style={{ fontSize: 12, color: '#DC2626', margin: '0 0 0.8rem' }}>{errors.email}</p>}

          {/* Username */}
          <label style={{ display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', color: MUTED, textTransform: 'uppercase', marginBottom: 6 }}>Username</label>
          <div style={{ position: 'relative', marginBottom: errors.username ? 4 : '1.1rem' }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: MUTED, display: 'flex' }}><UserIcon /></span>
            <input type="text" placeholder="johndoe" value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} style={inputStyle('username')} />
          </div>
          {errors.username && <p style={{ fontSize: 12, color: '#DC2626', margin: '0 0 0.8rem' }}>{errors.username}</p>}

          {/* Password */}
          <label style={{ display: 'block', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', color: MUTED, textTransform: 'uppercase', marginBottom: 6 }}>Password</label>
          <div style={{ position: 'relative', marginBottom: 4 }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: MUTED, display: 'flex' }}><LockIcon /></span>
            <input
              type={showPass ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              style={{ ...inputStyle('password'), paddingRight: 38 }}
            />
            <button onClick={() => setShowPass(s => !s)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: MUTED, display: 'flex', padding: 0 }}>
              {showPass
                ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
              }
            </button>
          </div>
          {errors.password
            ? <p style={{ fontSize: 12, color: '#DC2626', margin: '0 0 1rem' }}>{errors.password}</p>
            : <p style={{ fontSize: 11, color: MUTED, margin: '4px 0 1rem' }}>Min. 8 characters with at least one number.</p>
          }

          {/* Terms */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: TEXT, cursor: 'pointer' }}>
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} style={{ accentColor: P }} />
              I agree to the{' '}
              <span style={{ color: P, fontWeight: 500 }}>Terms of Service</span>
              {' '}and{' '}
              <span style={{ color: P, fontWeight: 500 }}>Privacy Policy</span>
            </label>
            {errors.agreed && <p style={{ fontSize: 12, color: '#DC2626', margin: '6px 0 0' }}>{errors.agreed}</p>}
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{ width: '100%', padding: '11px 0', borderRadius: 8, background: loading ? '#3730A3' : P, color: '#fff', fontSize: 14, fontWeight: 600, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}
          >
            {loading ? 'Creating account…' : 'Create My Account →'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '1.25rem 0', color: MUTED, fontSize: 12 }}>
            <div style={{ flex: 1, height: 1, background: BORDER }} />
            or register with
            <div style={{ flex: 1, height: 1, background: BORDER }} />
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {['Google', 'Microsoft'].map(label => (
              <button key={label} style={{ flex: 1, padding: '9px 0', borderRadius: 8, background: '#fff', border: `1px solid ${BORDER}`, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', color: TEXT }}>
                {label}
              </button>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: 13, color: MUTED }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: P, fontWeight: 500, textDecoration: 'none' }}>Log in here</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
