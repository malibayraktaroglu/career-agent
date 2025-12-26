
import React, { useState, useEffect } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import './HubPage.css'
import '../App.css'

function ResumeFixPage() {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const context = searchParams.get('context') || 'bullet_points'

    // State
    const [suggestion, setSuggestion] = useState('')
    const [hasCopied, setHasCopied] = useState(false)

    // Context Data Map for Resume
    const contextData = {
        bullet_points: {
            title: "Fix: Impactful Bullet Points",
            problem: "Current bullets describe tasks, not achievements.",
            guidance: [
                "Quantify your impact using numbers (%, $, #).",
                "Start with a strong action verb (Accelerated, Developed, Optimized).",
                "Connect your actions to a business result."
            ],
            whyItMatters: [
                "Recruiters look for evidence of value delivery.",
                "Metrics make your claims believable and scalable.",
                "Action verbs increase the dynamic feel of your resume."
            ],
            mockSuggestion: "• Cross-functionally aligned 4 departments (Sales, Ops, Finance, HR) to streamline processing, reducing operational overhead by 15%.\n• Optimized database queries, reducing average load times by 40% and cutting infrastructure costs by $12k/year.\n• Managed a $50k quarterly budget, delivering all project milestones on time and under budget."
        },
        header_contact: {
            title: "Fix: Header & Contact Info",
            problem: "Missing professional links or location.",
            guidance: [
                "Include a clean LinkedIn Profile URL.",
                "Add your City, State (Recruiters search by location).",
                "Ensure your email is professional (firstname.lastname@email.com)."
            ],
            whyItMatters: [
                "Recruiters need to know where you are located for tax/legal reasons.",
                "LinkedIn is your social proof; missing it is a red flag.",
                "Ease of contact is priority #1."
            ],
            mockSuggestion: "City, State | professional.email@gmail.com | linkedin.com/in/yourprofile | github.com/yourhandle"
        },
        skills: {
            title: "Fix: ATS Keywords",
            problem: "Crucial industry keywords are missing.",
            guidance: [
                "Analyze the job description for 'hard' skills.",
                "Group skills into categories (e.g., Languages, Tools, Frameworks).",
                "Avoid listing redundant skills."
            ],
            whyItMatters: [
                "ATS algorithms filter candidates based on keyword match percentage.",
                "Missing core skills (e.g., React for a Front-end role) can disqualify you automatically."
            ],
            mockSuggestion: "Languages: JavaScript (ES6+), TypeScript, SQL, HTML5/CSS3\nFrameworks: React.js, Next.js, Node.js, Express, Tailwind CSS\nTools: Git, Docker, AWS (S3, Lambda), Jira, Postman"
        }
    }

    const activeData = contextData[context] || contextData.bullet_points

    useEffect(() => {
        setSuggestion(activeData.mockSuggestion)
        setHasCopied(false)
    }, [context, activeData.mockSuggestion])

    const handleCopy = () => {
        navigator.clipboard.writeText(suggestion).then(() => {
            setHasCopied(true)
        })
    }

    const handleComplete = () => {
        localStorage.setItem(`resume_fix_completed_${context}`, 'true')
        navigate('/resume-scanner?step=report')
    }

    return (
        <div className="hub-wrapper">
            <nav className="hub-navbar">
                <div className="nav-brand" onClick={() => navigate('/home')} style={{ cursor: 'pointer' }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="20" height="20" rx="4" fill="#0f172a" stroke="none" />
                        <path d="M7 8H17" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <path d="M7 12H13" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <path d="M7 16H11" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span>CareerAgent</span>
                </div>
                <div className="nav-menu">
                    <Link to="/home" className="nav-link">Dashboard</Link>
                    <Link to="/resume-scanner" className="nav-link">Back to Scanner</Link>
                </div>
            </nav>

            <main className="hub-container" style={{ maxWidth: '1000px', marginTop: '2rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0f172a' }}>{activeData.title}</h1>
                </div>

                <div className="dashboard-grid" style={{ gridTemplateColumns: 'minmax(300px, 450px) 1fr', gap: '2rem' }}>
                    {/* Left Column: Guidance */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="card" style={{ background: '#fef2f2', border: '1px solid #fee2e2' }}>
                            <h3 style={{ color: '#991b1b', marginBottom: '1rem' }}>🚫 What's Wrong</h3>
                            <p style={{ fontWeight: '500', marginBottom: '1rem', color: '#7f1d1d' }}>
                                {activeData.problem}
                            </p>
                            <ul style={{ paddingLeft: '1.25rem', color: '#991b1b' }}>
                                {activeData.guidance.map((item, i) => (
                                    <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="card">
                            <h3 style={{ color: '#0f172a', marginBottom: '1rem' }}>🔍 Recruiter Logic</h3>
                            <ul style={{ paddingLeft: '1.25rem', color: '#475569' }}>
                                {activeData.whyItMatters.map((item, i) => (
                                    <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Suggestion */}
                    <div>
                        <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <h3 style={{ color: '#0f172a', marginBottom: '1rem' }}>AI Suggested Version</h3>
                            <div style={{
                                flexGrow: 1,
                                padding: '1.5rem',
                                background: '#f8fafc',
                                borderRadius: '0.75rem',
                                border: '1px solid #e2e8f0',
                                color: '#334155',
                                fontFamily: 'monospace',
                                whiteSpace: 'pre-wrap',
                                fontSize: '1rem',
                                lineHeight: '1.6',
                                marginBottom: '1.5rem'
                            }}>
                                {suggestion}
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                                <button
                                    className="btn-primary"
                                    onClick={handleCopy}
                                    style={{ flex: 1 }}
                                >
                                    {hasCopied ? 'Copied! ✨' : 'Copy to Clipboard'}
                                </button>

                                {hasCopied && (
                                    <button
                                        className="btn-outline"
                                        style={{
                                            flex: 1,
                                            background: '#10b981',
                                            color: 'white',
                                            border: 'none',
                                            fontWeight: '700'
                                        }}
                                        onClick={handleComplete}
                                    >
                                        Mark as Finished
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default ResumeFixPage
