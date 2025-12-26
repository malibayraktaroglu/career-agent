import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'

function Home() {
    const navigate = useNavigate();

    const handleStartAudit = () => {
        navigate('/input');
    };

    return (
        <div className="app">
            {/* Navigation */}

            <nav className="navbar">
                <div className="container nav-content">
                    <div className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" />
                            <path d="M7 8H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <path d="M7 12H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <path d="M7 16H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        CareerAgent
                    </div>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="container split-layout">
                {/* Left Column: Hero */}
                <section className="hero">
                    <h1>
                        Become Visible to <br />
                        <span style={{ color: 'var(--color-accent)' }}>Hiring Managers</span>
                    </h1>
                    <p>
                        The professional AI agent that audits your LinkedIn profile and resume to increase recruiter visibility and job opportunities.
                    </p>
                    <button
                        className="btn btn-primary"
                        onClick={handleStartAudit}
                        style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}
                    >
                        Start LinkedIn Profile Optimization
                    </button>
                </section>

                {/* Right Column: Why Optimize? */}
                <section className="features-container">
                    <div className="features">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="M21 21L16.65 16.65" />
                                </svg>
                            </div>
                            <div className="feature-content">
                                <h3>Recruiter Visibility</h3>
                                <p>Optimize keywords to appear in more recruiter searches.</p>
                            </div>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                            </div>
                            <div className="feature-content">
                                <h3>Professional Credibility</h3>
                                <p>Signal seniority and competence through data-driven structuring.</p>
                            </div>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                            <div className="feature-content">
                                <h3>Job Opportunity Inflow</h3>
                                <p>Positioning yourself correctly brings opportunities to you.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <div className="container">
                    <p>© 2025 CareerAgent. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}

export default Home
