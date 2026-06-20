import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const P = '#4F46E5'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F5F6FA', fontFamily: "'Work Sans', sans-serif" }}>
      {/* Navbar */}
      <nav style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', padding: '0 2rem', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 18, color: P }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L3 7v5c0 5.25 3.8 10.15 9 11.35C17.2 22.15 21 17.25 21 12V7L12 2z" fill={P} />
            <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Aegis
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 14, color: '#374151' }}>
            👋 {user?.full_name}
            <span style={{ marginLeft: 8, fontSize: 11, background: P + '18', color: P, borderRadius: 20, padding: '2px 8px', fontWeight: 600 }}>
              {user?.role}
            </span>
          </span>
          <button
            onClick={handleLogout}
            style={{ padding: '6px 16px', borderRadius: 8, background: 'none', border: '1px solid #E5E7EB', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', color: '#374151', fontWeight: 500 }}
          >
            Sign out
          </button>
        </div>
      </nav>

      {/* Content */}
      <div style={{ maxWidth: 800, margin: '4rem auto', padding: '0 2rem', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🛡️</div>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#111827', marginBottom: 8 }}>
          Welcome to Aegis, {user?.full_name?.split(' ')[0]}!
        </h1>
        <p style={{ fontSize: 16, color: '#6B7280', marginBottom: '3rem' }}>
          You're successfully authenticated. Your dashboard will be built here.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { label: 'Username', value: user?.username },
            { label: 'Email', value: user?.email },
            { label: 'Role', value: user?.role },
          ].map(item => (
            <div key={item.label} style={{ background: '#fff', borderRadius: 12, border: '1px solid #E5E7EB', padding: '1.25rem' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                {item.label}
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
