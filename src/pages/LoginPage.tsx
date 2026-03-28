import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginRequest } from '../api/auth'
import { PUBLIC_IMAGE_PATHS } from '../config/assets'
import {
  IconAlertCircle,
  IconClose,
  IconEye,
  IconEyeOff,
  IconGoogle,
  IconLock,
  IconMail,
} from '../components/icons/AuthIcons'
import './LoginPage.css'

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('domat@example.com')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [sideImageVisible, setSideImageVisible] = useState(true)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPasswordError(null)
    setSubmitting(true)
    try {
      await loginRequest({ email, password, remember })
      setPasswordError(null)
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-split">
      <aside className="auth-split__brand" aria-hidden>
        <div className="auth-split__brand-bg" />
        {sideImageVisible ? (
          <img
            src={PUBLIC_IMAGE_PATHS.loginSide}
            alt=""
            className="auth-split__brand-cover"
            decoding="async"
            onError={() => setSideImageVisible(false)}
          />
        ) : null}
        <div className="auth-split__brand-scrim" />
        <div className="auth-split__brand-inner">
          <p className="auth-split__headline">
            <span className="auth-split__headline-line auth-split__headline-line--1">Start Your</span>
            <span className="auth-split__headline-line auth-split__headline-line--2">Journey</span>
            <span className="auth-split__headline-line auth-split__headline-line--3">with Us</span>
          </p>
          <div className="auth-split__brand-spacer" />
          <div className="auth-split__footer-brand">
            <div className="auth-split__logo-mark" aria-hidden>
              <svg viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="19" stroke="white" strokeOpacity="0.35" strokeWidth="1" />
                <path
                  d="M12 26V14l8 6 8-6v12"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="auth-split__tagline">
              We&apos;re crafting Laravel-powered APIs and experiences that solve real problems
            </p>
          </div>
        </div>
      </aside>

      <main className="auth-split__panel">
        <button
          type="button"
          className="auth-split__close"
          aria-label="Close"
          onClick={() => navigate(-1)}
        >
          <IconClose />
        </button>

        <div className="auth-split__form-wrap">
          <header className="auth-split__header">
            <h1 className="auth-split__title">Welcome Back</h1>
            <p className="auth-split__subtitle">Sign in to your account</p>
          </header>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label className="auth-label" htmlFor="email">
                Email
              </label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">
                  <IconMail />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="auth-input"
                  placeholder="domat@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-label" htmlFor="password">
                Password
              </label>
              <div
                className={`auth-input-wrap${passwordError ? ' auth-input-wrap--error' : ''}`}
              >
                <span className="auth-input-icon">
                  <IconLock />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="auth-input auth-input--with-toggle"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (passwordError) setPasswordError(null)
                  }}
                  required
                />
                <button
                  type="button"
                  className="auth-input-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <IconEyeOff /> : <IconEye />}
                </button>
              </div>
              {passwordError ? (
                <p className="auth-field-error" role="alert">
                  <IconAlertCircle />
                  <span>{passwordError}</span>
                </p>
              ) : null}
            </div>

            <div className="auth-row">
              <label className="auth-check">
                <input
                  type="checkbox"
                  name="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="auth-link">
                Forgot Password
              </Link>
            </div>

            <button type="submit" className="auth-btn auth-btn--primary" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="auth-sep">
            <span>or</span>
          </div>

          <button type="button" className="auth-btn auth-btn--google">
            <IconGoogle />
            Sign in with Google
          </button>

          <p className="auth-bottom">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="auth-link">
              Sign up
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
