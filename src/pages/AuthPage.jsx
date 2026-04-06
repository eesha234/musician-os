import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function AuthPage({ mode = 'login' }) {
  const [isLogin, setIsLogin] = useState(mode === 'login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (isLogin) {
      const ok = login(form.email, form.password)
      if (ok) navigate('/profile')
      else setError('No account found. Please sign up first.')
    } else {
      if (!form.name.trim()) return setError('Enter your artist name')
      if (!form.email.trim()) return setError('Enter your email')
      if (!form.password.trim()) return setError('Enter a password')
      signup(form)
      navigate('/onboarding')
    }
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  }
  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }

  return (
    <div className="auth-wrap" style={{ background: 'var(--obsidian)' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(200,169,126,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <motion.div className="auth-box" variants={stagger} initial="hidden" animate="show">

        <motion.div variants={fadeUp}>
          <Link to="/" style={{ display: 'block', textDecoration: 'none', marginBottom: '48px' }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '28px', color: 'var(--accent)', letterSpacing: '0.1em' }}>Amplify</div>
          </Link>
        </motion.div>

        <motion.div variants={fadeUp} style={{ marginBottom: '36px' }}>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '40px', fontWeight: 300, color: 'var(--warm-white)', marginBottom: '8px', lineHeight: 1.1 }}>
            {isLogin ? 'Welcome back.' : 'Start your journey.'}
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6 }}>
            {isLogin ? 'Your music career, all in one place.' : 'Create your profile in under 2 minutes.'}
          </p>
        </motion.div>

        <motion.form variants={fadeUp} onSubmit={submit}>
          {!isLogin && (
            <div className="input-group">
              <label className="input-label">Your Artist Name</label>
              <input className="input" placeholder="e.g. Nova, DJ Rahul, Anika Shah..." value={form.name} onChange={e => set('name', e.target.value)} autoFocus />
            </div>
          )}

          <div className="input-group">
            <label className="input-label">Email</label>
            <input className="input" type="email" placeholder="hello@yourname.com" value={form.email} onChange={e => set('email', e.target.value)} />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input className="input" type="password" placeholder="••••••••" value={form.password} onChange={e => set('password', e.target.value)} />
          </div>

          {error && (
            <p style={{ color: 'var(--red)', fontSize: '12px', marginBottom: '16px', fontFamily: 'Space Mono, monospace', letterSpacing: '0.5px' }}>
              {error}
            </p>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', textAlign: 'center', marginBottom: '24px' }}>
            {isLogin ? 'Sign In →' : 'Create Account →'}
          </button>

          <p style={{ fontSize: '13px', color: 'var(--muted)', textAlign: 'center' }}>
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" onClick={() => { setIsLogin(!isLogin); setError('') }} style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'none', fontSize: '13px', fontFamily: 'DM Sans, sans-serif', textDecoration: 'underline' }}>
              {isLogin ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </motion.form>

      </motion.div>
    </div>
  )
}
