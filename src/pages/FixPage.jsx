import React, { useState, useEffect } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import '../App.css'

function FixPage() {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const context = searchParams.get('context') || 'headline'

    // State
    const [suggestion, setSuggestion] = useState('')
    const [hasCopied, setHasCopied] = useState(false)

    // Context Data Map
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
        },
        education: {
            title: "Fix: Education",
            problem: "Education section is underutilized.",
            guidance: [
                "List relevant coursework if recent grad.",
                "Include honors or awards.",
                "Don't list high school if you have a degree."
            ],
            whyItMatters: "Verifies your foundation and background.",
            mockSuggestion: "Bachelor of Science in Computer Science\nUniversity of Tech, 2018-2022\n• Graduated with Honors (GPA: 3.8/4.0)\n• Relevant Coursework: Algorithms, Distributed Systems, Cloud Computing"
        },
        other: {
            title: "Fix: Other",
            problem: "Profile optimization needed.",
            guidance: ["Check your skills section.", "Ask for recommendations."],
            whyItMatters: "Completeness impacts search ranking.",
            mockSuggestion: "Skills: React, TypeScript, Node.js, AWS, Docker, Kubernetes, GraphQL\n\nLanguages: English (Native), Spanish (Intermediate)"
        }
    }

    const activeData = contextData[context] || contextData.headline

    useEffect(() => {
        // Set the mock suggestion immediately on load/context change
        setSuggestion(activeData.mockSuggestion)
        setHasCopied(false)
    }, [context, activeData.mockSuggestion])

    const handleCopy = () => {
        navigator.clipboard.writeText(suggestion).then(() => {
            setHasCopied(true)
        })
    }

    const handleComplete = () => {
        // Save completion status
        localStorage.setItem(`fix_completed_${context}`, 'true')
        // Redirect to Results
        navigate('/results')
    }

    return (
        <div className="app">
            <nav className="navbar">
                <div className="container nav-content" style={{ maxWidth: '100%' }}>
                    <div className="logo">CareerAgent</div>
                    <Link to="/results" className="nav-back-link">Back to Results</Link>
                </div>
            </nav>

            <main className="fix-studio-container">
                <div style={{ marginBottom: '2rem' }}>
                    <h1 className="content-title">{activeData.title}</h1>
                </div>

                <div className="studio-grid">
                    {/* Left Column: Guidance */}
                    <div className="studio-left">
                        <div className="studio-card">
                            <h3>🚫 What's Wrong</h3>
                            <p style={{ fontWeight: '500', marginBottom: '1rem', color: 'var(--color-warning)' }}>
                                {activeData.problem}
                            </p>
                            <div className="analysis-column">
                                <ul>
                                    {activeData.guidance.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="studio-card">
                            <h3>🧠 Recruiter Logic</h3>
                            <div className="analysis-column">
                                <ul>
                                    {Array.isArray(activeData.whyItMatters) ? (
                                        activeData.whyItMatters.map((item, i) => <li key={i}>{item}</li>)
                                    ) : (
                                        <li>{activeData.whyItMatters}</li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Suggestion (Read Only) */}
                    <div className="studio-right">
                        <div className="studio-card">
                            <h3>Suggested Improved Version</h3>
                            <div className="studio-textarea" style={{ backgroundColor: '#f9fafb', whiteSpace: 'pre-wrap' }}>
                                {suggestion}
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
                                <button
                                    className="btn btn-primary"
                                    onClick={handleCopy}
                                >
                                    {hasCopied ? 'Copied! ✨' : 'Copy to Clipboard'}
                                </button>

                                {hasCopied && (
                                    <button
                                        className="btn btn-sm"
                                        style={{
                                            backgroundColor: '#16a34a',
                                            color: 'white',
                                            border: 'none',
                                            padding: '0.875rem 1.5rem',
                                            fontSize: '1rem'
                                        }}
                                        onClick={handleComplete}
                                    >
                                        Mark as Completed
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

export default FixPage
