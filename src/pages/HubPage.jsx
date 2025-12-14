import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './HubPage.css'
import '../App.css'

function HubPage() {
    // Determine initial score (simulated)
    const [linkedInScore, setLinkedInScore] = useState(62)
    const [fixesDone, setFixesDone] = useState(0)

    useEffect(() => {
        // Check local storage for fixes
        let done = 0
        if (localStorage.getItem('fix_completed_headline') === 'true') done++
        if (localStorage.getItem('fix_completed_summary') === 'true') done++
        if (localStorage.getItem('fix_completed_experience') === 'true') done++
        setFixesDone(done)

        // Boost score if fixes are done (simulated logic matching results page)
        if (done === 3) setLinkedInScore(88)
        else if (done > 0) setLinkedInScore(70)
    }, [])

    return (
        <div className="hub-container">
            {/* LEFT SIDEBAR */}
            <aside className="hub-sidebar">
                <div className="hub-logo">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" />
                        <path d="M7 8H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M7 12H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M7 16H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    CareerAgent
                </div>

                <div className="hub-welcome">
                    <h1>Good evening, Ali.</h1>
                    <p>Welcome back to your career toolkit.</p>
                </div>

                {/* Quick Links */}
                <div className="quick-links-section">
                    <div className="section-label">Quick Links</div>
                    <div className="quick-links-grid">
                        <div className="quick-link-card ql-pink">
                            <div className="quick-link-icon-wrapper">📄</div>
                            <span className="quick-link-label">Score My<br />Resume</span>
                        </div>
                        <div className="quick-link-card ql-teal">
                            <div className="quick-link-icon-wrapper">🎯</div>
                            <span className="quick-link-label">Targeted<br />Resume</span>
                        </div>
                        <Link to="/results" className="quick-link-card ql-purple">
                            <div className="quick-link-icon-wrapper">🔍</div>
                            <span className="quick-link-label">LinkedIn<br />Review</span>
                        </Link>
                    </div>
                </div>

                {/* Dashboard Menu */}
                <div className="section-label">Dashboard</div>
                <div className="sidebar-menu-grid">
                    <div className="menu-column">
                        <a href="#" className="menu-item active">⚡ Progress</a>
                        <a href="#" className="menu-item">📄 Resumes</a>
                        <a href="#" className="menu-item">🔗 LinkedIn</a>
                        <a href="#" className="menu-item">💬 Feedback</a>
                    </div>
                    <div className="menu-column">
                        <a href="#" className="menu-item pro-item">★ Get Pro</a>
                        <a href="#" className="menu-item">🛠 Tools</a>
                        <a href="#" className="menu-item">❓ Help</a>
                        <a href="#" className="menu-item">👤 Account</a>
                    </div>
                </div>
            </aside>

            {/* RIGHT MAIN CONTENT */}
            <main className="hub-content">
                <nav style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                    <button style={{ background: 'none', border: 'none', color: '#6b7280', fontSize: '0.875rem' }}>Logout</button>
                </nav>

                <div className="content-header">
                    <h2>Track your progress</h2>
                    <p>Our tools will guide you through the process of creating your most effective resume and LinkedIn profile.</p>
                </div>

                <div className="progress-cards-stack">
                    {/* Resume Score - Placeholder */}
                    <div className="progress-card">
                        <div className="pc-info">
                            <h3>Overall Resume Score</h3>
                            <span className="pc-desc">You have not uploaded your resume yet. Get your free resume score.</span>
                            <button className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}>
                                Upload Resume
                            </button>
                        </div>
                        <div className="pc-score-box">?/100</div>
                    </div>

                    {/* Targeted Resume - Placeholder */}
                    <div className="progress-card">
                        <div className="pc-info">
                            <h3>Targeted Resume Score</h3>
                            <span className="pc-desc">Match your resume to a job posting to fix.</span>
                            <button className="btn" style={{ background: '#f3f4f6', color: '#374151', fontSize: '0.85rem', padding: '0.5rem 1rem' }}>
                                Target your resume
                            </button>
                        </div>
                        <div className="pc-score-box">?/100</div>
                    </div>

                    {/* LinkedIn Score - Connected */}
                    <div className="progress-card">
                        <div className="pc-info">
                            <h3>LinkedIn Profile Score</h3>
                            <span className="pc-desc">
                                {fixesDone === 3
                                    ? "Great job! You've optimized your profile base."
                                    : "Your LinkedIn profile needs improvement and is not optimized."}
                            </span>
                            <Link to="/results" className="btn" style={{ background: '#f3f4f6', color: '#374151', fontSize: '0.85rem', padding: '0.5rem 1rem', textDecoration: 'none' }}>
                                {fixesDone === 3 ? "View Analysis" : "Continue Audit"}
                            </Link>
                        </div>
                        <div className="pc-score-box score-bad" style={{ color: fixesDone === 3 ? 'var(--color-accent)' : '#ef4444', background: fixesDone === 3 ? '#e0f2fe' : '#fef2f2' }}>
                            {linkedInScore}/100
                        </div>
                    </div>
                </div>

                {/* Additional Resources */}
                <div className="additional-resources">
                    <h3 style={{ fontSize: '1.2rem', color: '#1f2937', marginBottom: '1rem' }}>Additional Resources</h3>
                    <div className="resource-card">
                        <div>
                            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#6366f1', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Cover Letter Generator</h4>
                            <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Let our AI write a great cover letter for you, in seconds.</p>
                        </div>
                        <button className="btn" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem', background: '#f8fafc', border: '1px solid #e2e8f0' }}>Generate</button>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default HubPage
