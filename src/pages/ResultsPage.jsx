import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'
import './ResultsPage.css'

function ResultsPage() {
    const [activeSection, setActiveSection] = useState('overview')
    const [activeFix, setActiveFix] = useState(null) // 'headline', 'summary', etc.
    const [completedFixes, setCompletedFixes] = useState({})

    // Context Data (Moved from FixPage)
    const contextData = {
        headline: {
            title: "Fix: Headline",
            problem: "Your headline is invisible to recruiters.",
            guidance: [
                "Include your specific role (e.g. 'Senior Software Engineer').",
                "Add top 3 hard skills (e.g. 'React, Node, AWS').",
                "Remove generic buzzwords like 'Passionate problem solver'."
            ],
            whyItMatters: [
                "Recruiters search by keywords, not by 'passion'.",
                "It's the first thing they see in search results."
            ],
            mockSuggestion: "Senior Software Engineer | React, Node.js, AWS | Building Scalable Cloud Systems"
        },
        summary: {
            title: "Fix: Summary",
            problem: "Summary lacks a professional hook.",
            guidance: [
                "Start with your years of experience and core value.",
                "Mention your biggest career win.",
                "Keep it under 3 paragraphs."
            ],
            whyItMatters: [
                "It’s your elevator pitch.",
                "Most recruiters only read the first 2 lines."
            ],
            mockSuggestion: "Software Engineer with 5+ years of experience specializing in full-stack development. Proven track record of reducing latency by 40% for high-traffic e-commerce platforms. Expert in React, Node.js, and cloud infrastructure."
        },
        experience: {
            title: "Fix: Experience",
            problem: "Job descriptions are task-focused.",
            guidance: [
                "Focus on achievements, not duties.",
                "Use numbers and metrics ($).",
                "Start bullets with strong action verbs."
            ],
            whyItMatters: [
                "Past performance predicts future success.",
                "Metrics prove you delivered value, not just occupied a seat."
            ],
            mockSuggestion: "• Engineered a real-time analytics dashboard using React and D3.js, improving data visibility for 50+ enterprise clients.\n• Optimized database queries, reducing average load times by 40% and cutting infrastructure costs by 15%.\n• Led a team of 4 junior developers, conducting code reviews and implementing CI/CD pipelines that increased deployment frequency by 2x."
        }
    }

    // Load completed fixes on mount
    useEffect(() => {
        const loaded = {}
        Object.keys(contextData).forEach(key => {
            if (localStorage.getItem(`fix_completed_${key}`) === 'true') {
                loaded[key] = true
            }
        })
        setCompletedFixes(loaded)
    }, [])

    const openFix = (fixType) => {
        setActiveFix(fixType)
    }

    const closeFix = () => {
        setActiveFix(null)
    }

    const handleCompleteFix = (fixType) => {
        setCompletedFixes(prev => ({ ...prev, [fixType]: true }))
        localStorage.setItem(`fix_completed_${fixType}`, 'true')
        closeFix()
    }

    const menuItems = [
        { id: 'overview', label: 'Overview' },
        { id: 'headline', label: 'Headline' },
        { id: 'summary', label: 'Summary' },
        { id: 'experience', label: 'Experience' },
        { id: 'education', label: 'Education' },
        { id: 'other', label: 'Other' },
    ]

    const renderContent = () => {
        switch (activeSection) {
            case 'overview':
                return (
                    <div className="dashboard-content-wrapper">
                        <div className="content-header">
                            <div>
                                <h2 className="content-title">Overview</h2>
                                <p className="content-subtitle">
                                    High-level review from a recruiter’s perspective.
                                </p>
                            </div>
                        </div>

                        <div className="results-section">
                            <h3 className="section-heading-small">Top 3 Impact Fixes</h3>
                            <div className="impact-grid">
                                {/* Headline Impact Card */}
                                <div className={`impact-card ${completedFixes.headline ? 'completed-card' : ''}`}>
                                    <div className="impact-card-header">
                                        <span className="impact-tag">Headline</span>
                                        <span className="impact-score-number">
                                            {completedFixes.headline ? 72 : 52}/100
                                        </span>
                                    </div>
                                    <div className="impact-progress-track">
                                        <div
                                            className="impact-progress-fill"
                                            style={{ width: completedFixes.headline ? '72%' : '52%' }}
                                        ></div>
                                    </div>

                                    <h4 className="impact-title">Invisible to recruiters</h4>
                                    <p className="impact-desc">Your headline misses key hard skills and job titles that recruiters search for.</p>

                                    {completedFixes.headline ? (
                                        <div className="impact-status-fixed">
                                            <span>✓ Fixed</span>
                                            <span className="score-boost">+20 pts</span>
                                        </div>
                                    ) : (
                                        <button onClick={() => openFix('headline')} className="btn btn-primary btn-sm">
                                            Fix this →
                                        </button>
                                    )}
                                </div>

                                {/* Summary Impact Card */}
                                <div className={`impact-card ${completedFixes.summary ? 'completed-card' : ''}`}>
                                    <div className="impact-card-header">
                                        <span className="impact-tag">Summary</span>
                                        <span className="impact-score-number">
                                            {completedFixes.summary ? 75 : 60}/100
                                        </span>
                                    </div>
                                    <div className="impact-progress-track">
                                        <div
                                            className="impact-progress-fill"
                                            style={{ width: completedFixes.summary ? '75%' : '60%' }}
                                        ></div>
                                    </div>

                                    <h4 className="impact-title">Lacks professional hook</h4>
                                    <p className="impact-desc">Your summary acts as a generic bio instead of a compelling elevator pitch.</p>

                                    {completedFixes.summary ? (
                                        <div className="impact-status-fixed">
                                            <span>✓ Fixed</span>
                                            <span className="score-boost">+15 pts</span>
                                        </div>
                                    ) : (
                                        <button onClick={() => openFix('summary')} className="btn btn-primary btn-sm">
                                            Fix this →
                                        </button>
                                    )}
                                </div>

                                {/* Experience Impact Card */}
                                <div className={`impact-card ${completedFixes.experience ? 'completed-card' : ''}`}>
                                    <div className="impact-card-header">
                                        <span className="impact-tag">Experience</span>
                                        <span className="impact-score-number">
                                            {completedFixes.experience ? 70 : 55}/100
                                        </span>
                                    </div>
                                    <div className="impact-progress-track">
                                        <div
                                            className="impact-progress-fill"
                                            style={{ width: completedFixes.experience ? '70%' : '55%' }}
                                        ></div>
                                    </div>

                                    <h4 className="impact-title">Task-focused description</h4>
                                    <p className="impact-desc">Bullet points list responsibilities rather than measurable achievements and results.</p>

                                    {completedFixes.experience ? (
                                        <div className="impact-status-fixed">
                                            <span>✓ Fixed</span>
                                            <span className="score-boost">+15 pts</span>
                                        </div>
                                    ) : (
                                        <button onClick={() => openFix('experience')} className="btn btn-primary btn-sm">
                                            Fix this →
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Unlock Potential CTA - Shows only when all fixes are complete */}
                            {(completedFixes.headline && completedFixes.summary && completedFixes.experience) && (
                                <div className="unlock-potential-cta">
                                    <div className="unlock-content">
                                        <h3>Great job! You've optimized your profile base.</h3>
                                        <p>Save your progress and define your career goals to get your personalized action plan.</p>
                                        <Link to="/auth" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                                            Unlock Your Potential →
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )
            case 'headline':
                return (
                    <div className="dashboard-content-wrapper">
                        <div className="content-header">
                            <div>
                                <h2 className="content-title">Headline Review</h2>
                                <p className="content-subtitle">Your search engine optimization tag.</p>
                            </div>
                        </div>
                        <div className="analysis-card">
                            <div className="score-badge" style={{ display: 'inline-block', marginBottom: '1rem' }}>
                                Score: 6/10
                            </div>
                            <div className="detected-content">
                                <strong>Detected Headline:</strong> "Passionate problem solver | Tech Enthusiast"
                            </div>
                            <div className="analysis-grid">
                                <div className="analysis-column">
                                    <h4>What Works</h4>
                                    <ul>
                                        <li>Friendly tone</li>
                                        <li>No spelling errors</li>
                                    </ul>
                                </div>
                                <div className="analysis-column">
                                    <h4>What's Missing</h4>
                                    <ul>
                                        <li>Specific Job Title</li>
                                        <li>Hard Skills (React, Python)</li>
                                        <li>Industry context</li>
                                    </ul>
                                </div>
                            </div>
                            <button onClick={() => openFix('headline')} className="kpi-action-link" style={{ background: 'none', border: 'none', borderBottom: '2px solid transparent', padding: 0, cursor: 'pointer', fontFamily: 'inherit' }}>
                                Fix headline →
                            </button>
                        </div>
                    </div>
                )
            default:
                return (
                    <div className="dashboard-content-wrapper">
                        <h2 className="content-title" style={{ textTransform: 'capitalize' }}>{activeSection}</h2>
                        <div className="placeholder-state">
                            Detailed analysis for {activeSection} will be available soon.
                        </div>
                    </div>
                )
        }
    }

    return (
        <div className="app">
            <nav className="navbar">
                <div className="container nav-content" style={{ maxWidth: '100%' }}>
                    <div className="logo">CareerAgent</div>
                    <Link to="/input" className="nav-back-link">← Back to Input</Link>
                </div>
            </nav>

            <div className="dashboard-container">
                {/* Sidebar */}
                <aside className="dashboard-sidebar">
                    <div className="sidebar-score">
                        <div className="sidebar-score-circle">
                            <span className="sidebar-score-value">62</span>
                        </div>
                        <div className="sidebar-score-label">Overall Score</div>
                    </div>

                    <nav className="sidebar-menu">
                        {menuItems.map(item => (
                            <button
                                key={item.id}
                                className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
                                onClick={() => setActiveSection(item.id)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    <div className="sidebar-footer">
                        <div className="pro-badge">
                            <span className="badge-icon">🔒</span>
                            <div className="badge-text">
                                <span style={{ fontWeight: '700' }}>AI Coach</span>
                                <span>Unlock with Pro</span>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="dashboard-main">
                    {renderContent()}

                    {/* Inline Fix Panel Overlay */}
                    {activeFix && (
                        <FixPanel
                            fixType={activeFix}
                            data={contextData[activeFix]}
                            onClose={closeFix}
                            onComplete={() => handleCompleteFix(activeFix)}
                        />
                    )}
                </main>
            </div>
        </div>
    )
}

function FixPanel({ fixType, data, onClose, onComplete }) {
    const [hasCopied, setHasCopied] = useState(false)

    useEffect(() => {
        setHasCopied(false)
    }, [fixType])

    const handleCopy = () => {
        navigator.clipboard.writeText(data.mockSuggestion).then(() => {
            setHasCopied(true)
        })
    }

    if (!data) return null

    return (
        <div className="fix-panel-overlay">
            <div className="fix-panel-header">
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{data.title}</h3>
                <button onClick={onClose} className="fix-panel-close">×</button>
            </div>

            <div className="fix-panel-content">
                {/* Left Col: Guidance */}
                <div className="fix-panel-col">
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>What's Wrong</h4>
                        <p style={{ fontWeight: '500', color: 'var(--color-warning)', fontSize: '1rem' }}>{data.problem}</p>
                    </div>
                    <div>
                        <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Recruiter Logic</h4>
                        <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.95rem', color: 'var(--color-text-secondary)' }}>
                            {data.whyItMatters.map((item, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{item}</li>)}
                        </ul>
                    </div>
                </div>

                {/* Right Col: Suggestion */}
                <div className="fix-panel-col">
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Suggested Improved Version</h4>
                    <div style={{
                        background: '#f9fafb',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        border: '1px solid var(--color-border)',
                        whiteSpace: 'pre-wrap',
                        fontSize: '0.95rem',
                        marginBottom: '1rem'
                    }}>
                        {data.mockSuggestion}
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-primary btn-sm" onClick={handleCopy}>
                            {hasCopied ? 'Copied! ✨' : 'Copy to Clipboard'}
                        </button>
                        {hasCopied && (
                            <button className="btn btn-sm" style={{ background: '#16a34a', color: 'white', border: 'none' }} onClick={onComplete}>
                                Mark as Completed
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}



export default ResultsPage
