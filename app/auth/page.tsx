'use client'

import { useState } from 'react'
import { login, signUp } from '@/lib/auth'
import { useRouter } from 'next/navigation'

export default function AuthPage() {
  const router = useRouter()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    if (isLogin) {
      const result = await login(email, password)
      if (result.success) {
        setMessage('✓ Login successful')
        setTimeout(() => router.push('/dashboard'), 800)
      } else {
        setMessage(`✕ ${result.error}`)
      }
    } else {
      const result = await signUp(email, password, fullName)
      if (result.success) {
        setMessage('✓ Account created. Check your email.')
      } else {
        setMessage(`✕ ${result.error}`)
      }
    }
    setLoading(false)
  }

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        @keyframes slideRight {
          from { transform: translateX(-10px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        * { box-sizing: border-box; }

        .auth-container {
          background: #000000;
          min-height: 100vh;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .auth-bg-image {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 50%, rgba(255,255,255,0.08) 0%, transparent 50%),
                      radial-gradient(circle at 70% 80%, rgba(255,255,255,0.05) 0%, transparent 50%);
          z-index: 0;
        }

        .auth-nav {
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          position: relative;
          z-index: 10;
          animation: slideRight 0.6s ease-out;
        }

        .auth-logo {
          font-size: 1.5rem;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .auth-form-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          min-height: calc(100vh - 100px);
          position: relative;
          z-index: 5;
        }

        .auth-card {
          width: 100%;
          max-width: 440px;
          animation: fadeIn 0.7s ease-out;
        }

        .auth-tag {
          display: inline-block;
          padding: 0.5rem 1.25rem;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50px;
          font-size: 0.75rem;
          letter-spacing: 3px;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
        }

        .auth-title {
          font-size: 3rem;
          font-weight: 900;
          line-height: 1;
          letter-spacing: -1px;
          margin: 0 0 1rem 0;
          text-transform: uppercase;
        }

        .auth-subtitle {
          color: rgba(255,255,255,0.6);
          font-size: 0.95rem;
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }

        .input-group {
          margin-bottom: 1.25rem;
        }

        .input-label {
          display: block;
          font-size: 0.7rem;
          letter-spacing: 2px;
          color: rgba(255,255,255,0.5);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          font-weight: 600;
        }

        .auth-input {
          width: 100%;
          padding: 1rem 0;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.2);
          color: white;
          font-size: 1rem;
          outline: none;
          transition: all 0.3s ease;
        }

        .auth-input:focus {
          border-bottom-color: white;
        }

        .auth-input::placeholder {
          color: rgba(255,255,255,0.3);
        }

        .primary-btn {
          width: 100%;
          padding: 1.1rem;
          background: white;
          color: black;
          border: none;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          margin-top: 1rem;
          transition: all 0.3s ease;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .primary-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(255,255,255,0.2);
        }

        .primary-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .secondary-btn {
          width: 100%;
          padding: 1.1rem;
          background: transparent;
          color: white;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          margin-top: 0.75rem;
          transition: all 0.3s ease;
          text-transform: uppercase;
        }

        .secondary-btn:hover {
          border-color: white;
          background: rgba(255,255,255,0.05);
        }

        .message-box {
          padding: 1rem;
          border-radius: 8px;
          margin-top: 1rem;
          font-size: 0.85rem;
          text-align: center;
          animation: fadeIn 0.3s ease-out;
        }

        .message-success {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.3);
        }

        .message-error {
          background: rgba(239,68,68,0.15);
          border: 1px solid rgba(239,68,68,0.4);
          color: #fca5a5;
        }

        .back-link {
          text-align: center;
          margin-top: 2rem;
          color: rgba(255,255,255,0.5);
          font-size: 0.85rem;
        }

        .back-link a {
          color: white;
          text-decoration: none;
          font-weight: 600;
        }

        .pulse-icon {
          font-size: 1.5rem;
          animation: pulse 2s ease-in-out infinite;
        }
      `}</style>

      <div className="auth-container">
        <div className="auth-bg-image"></div>

        {/* Header */}
        <nav className="auth-nav">
          <span className="pulse-icon">〰️</span>
          <span className="auth-logo">PULSE</span>
        </nav>

        {/* Form */}
        <div className="auth-form-wrapper">
          <div className="auth-card">
            <div className="auth-tag">
              {isLogin ? 'MEMBER · ACCESS' : 'JOIN · THE · MOVEMENT'}
            </div>

            <h1 className="auth-title">
              {isLogin ? 'Welcome\nBack' : 'Start\nToday'}
            </h1>

            <p className="auth-subtitle">
              {isLogin
                ? 'Sign in to continue pushing beyond your limits. No shortcuts. Just results.'
                : 'Join the community engineered to push you further than you thought possible.'}
            </p>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="input-group">
                  <label className="input-label">Full Name</label>
                  <input
                    className="auth-input"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    placeholder="Enter your name"
                  />
                </div>
              )}

              <div className="input-group">
                <label className="input-label">Email</label>
                <input
                  className="auth-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                />
              </div>

              <div className="input-group">
                <label className="input-label">Password</label>
                <input
                  className="auth-input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                />
              </div>

              <button type="submit" disabled={loading} className="primary-btn">
                {loading ? 'PROCESSING...' : isLogin ? 'START TRAINING →' : 'CREATE ACCOUNT →'}
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  setIsLogin(!isLogin)
                  setMessage('')
                }}
              >
                {isLogin ? 'CREATE NEW ACCOUNT' : 'BACK TO LOGIN'}
              </button>
            </form>

            {message && (
              <div className={`message-box ${message.includes('✓') ? 'message-success' : 'message-error'}`}>
                {message}
              </div>
            )}

            <div className="back-link">
              <a href="/">← Back to home</a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}