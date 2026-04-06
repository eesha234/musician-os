import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/dashboard', icon: '⬡', label: 'Dashboard' },
  { to: '/profile', icon: '◉', label: 'My Profile' },
  { to: '/gigs', icon: '◈', label: 'Gig Board' },
  { to: '/network', icon: '◎', label: 'Network' },
  { to: '/messages', icon: '◫', label: 'Messages' },
  { to: '/payments', icon: '◇', label: 'Payments' },
  { to: '/content', icon: '◌', label: 'Content' },
  { to: '/insights', icon: '◰', label: 'Insights' },
]

export default function AppShell({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="sb-logo" onClick={() => navigate('/')} style={{ cursor: 'none' }}>
          Amplify
        </div>

        <div className="sb-section">Platform</div>
        {navItems.slice(0, 4).map(({ to, icon, label }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `sb-link${isActive ? ' active' : ''}`}>
            <span className="icon">{icon}</span>
            {label}
          </NavLink>
        ))}

        <div className="sb-section">Tools</div>
        {navItems.slice(4).map(({ to, icon, label }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `sb-link${isActive ? ' active' : ''}`}>
            <span className="icon">{icon}</span>
            {label}
          </NavLink>
        ))}

        <div className="sb-bottom">
          <div className="sb-user" onClick={handleLogout} title="Click to logout">
            <div className="sb-avatar">{user?.avatar || 'A'}</div>
            <div>
              <div className="sb-name">{user?.name || 'Artist'}</div>
              <div className="sb-handle">@{user?.handle || 'artist'}</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="app-content">
        {children}
      </main>
    </div>
  )
}
