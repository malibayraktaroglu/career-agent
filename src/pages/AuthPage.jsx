
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './AuthPage.css'
import '../App.css'

function AuthPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        // Simulate auth success
        console.log("Auth success", { email })
        // Redirect to Hub
        navigate('/home')
    }

    return (
        <div className="auth-page-container">
            {/* 1) Header: Branding only */}
            <header className="auth-header">
                <div className="auth-logo">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" />
                        <path d="M7 8H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M7 12H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M7 16H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    CareerAgent
                </div>
            </header>

            {/* 2) Main Content */}
            <div className="auth-content">
                <div className="auth-card">
                    <h1 className="auth-title">Save your progress</h1>
                    <p className="auth-subtitle">
                        You’ve improved your LinkedIn profile.<br />
                        Create an account to keep your fixes and continue with CareerAgent.
                    </p>

                    <button type="button" className="btn btn-google" onClick={() => navigate('/home')}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>

                    <div className="auth-separator">or</div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                className="form-input"
                                placeholder="name@work-email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                className="form-input"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        <div className="form-group checkbox-group" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '0.75rem' }}>
                            <input
                                type="checkbox"
                                id="consent"
                                required
                                style={{ marginTop: '0.25rem', accentColor: 'var(--color-accent)' }}
                            />
                            <label htmlFor="consent" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: '400', lineHeight: '1.4' }}>
                                I agree to the processing of my personal data and accept the <a href="#" style={{ color: 'var(--color-accent)' }}>Terms of Service</a>.
                            </label>
                        </div>

                        {/* 4) Primary CTA */}
                        <button type="submit" className="btn btn-primary btn-auth-primary">
                            Save my progress & continue
                        </button>
                    </form>

                    {/* 5) Reassurance */}
                    <div className="reassurance-text">
                        We don’t post to LinkedIn. No spam. Your data stays private.
                    </div>

                    {/* 6) Secondary option */}
                    <div className="auth-footer">
                        Already have an account? <Link to="/auth" className="login-link">Log in</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AuthPage
