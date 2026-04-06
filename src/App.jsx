import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import AppShell from './components/AppShell'

// Landing sections
import Hero from './sections/Hero'
import Origin from './sections/Origin'
import SonicObjects from './sections/SonicObjects'
import LiveExperiences from './sections/LiveExperiences'
import Contact from './sections/Contact'

// Pages
import AuthPage from './pages/AuthPage'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import ProfilePage from './pages/ProfilePage'
import EditProfile from './pages/EditProfile'
import GigBoard from './pages/GigBoard'
import Network from './pages/Network'
import Messages from './pages/Messages'
import Payments from './pages/Payments'
import ContentEngine from './pages/ContentEngine'
import Insights from './pages/Insights'

function LandingPage() {
  return (
    <div style={{ background: 'var(--obsidian)' }}>
      <Navbar />
      <main>
        <Hero />
        <Origin />
        <SonicObjects />
        <LiveExperiences />
        <Contact />
      </main>
    </div>
  )
}

function Protected({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <AppShell>{children}</AppShell>
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/signup" element={<AuthPage mode="signup" />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
      <Route path="/profile" element={<Protected><ProfilePage /></Protected>} />
      <Route path="/profile/edit" element={<Protected><EditProfile /></Protected>} />
      <Route path="/gigs" element={<Protected><GigBoard /></Protected>} />
      <Route path="/network" element={<Protected><Network /></Protected>} />
      <Route path="/messages" element={<Protected><Messages /></Protected>} />
      <Route path="/payments" element={<Protected><Payments /></Protected>} />
      <Route path="/content" element={<Protected><ContentEngine /></Protected>} />
      <Route path="/insights" element={<Protected><Insights /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="grain-overlay" />
        <Cursor />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
