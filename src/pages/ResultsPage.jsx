
import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { analyzeProfile } from '../utils/analyzer'
import '../App.css'
import './HubPage.css' // Import HubPage styles for consistent design variables

function ResultsPage() {
    const [activeSection, setActiveSection] = useState('overview')
    const [activeFix, setActiveFix] = useState(null)
    const [completedFixes, setCompletedFixes] = useState({})
    const [user, setUser] = useState(null)
    const [isSaving, setIsSaving] = useState(false)
    const [analysisResult, setAnalysisResult] = useState(null)
    const navigate = useNavigate()

    // ... (useEffects and data fetching remain same) ...
    // 1. Kullanıcı oturumunu kontrol et
    useEffect(() => {
        const checkUser = async () => {
            const { data } = await supabase.auth.getUser()
            setUser(data?.user)
        }
        checkUser()
    }, [])

    // 2. YENİ: Analizi Başlat
    useEffect(() => {
        const jobTitle = localStorage.getItem('jobTitle') || 'Software Engineer'
        const linkedinUrl = localStorage.getItem('linkedinUrl') || ''
        const resumeText = localStorage.getItem('resumeText') || null;

        const result = analyzeProfile(jobTitle, linkedinUrl, resumeText)
        setAnalysisResult(result)
    }, [])

    // ... (getContextData logic remains same) ...
    const getContextData = () => {
        if (!analysisResult) return null;
        const { presetUsed } = analysisResult;
        return {
            headline: {
                title: "Fix: Headline",
                problem: "Your headline is invisible to recruiters.",
                guidance: [
                    `Include your specific role (e.g. '${presetUsed.keywords[0]}').`,
                    `Add top 3 hard skills (e.g. '${presetUsed.keywords.slice(0, 3).join(", ")}').`,
                    "Remove generic buzzwords like 'Passionate problem solver'."
                ],
                whyItMatters: [
                    "Recruiters search by keywords, not by 'passion'.",
                    "It's the first thing they see in search results."
                ],
                mockSuggestion: presetUsed.headline_fix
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
                mockSuggestion: presetUsed.summary_fix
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
                mockSuggestion: presetUsed.experience_fix
            }
        };
    };
    const contextData = getContextData();

    // Load fixes
    useEffect(() => {
        if (!contextData) return
        const loaded = {}
        Object.keys(contextData).forEach(key => {
            if (localStorage.getItem(`fix_completed_${key}`) === 'true') {
                loaded[key] = true
            }
        })
        setCompletedFixes(loaded)
    }, [analysisResult])


    const openFix = (fixType) => setActiveFix(fixType)
    const closeFix = () => setActiveFix(null)
    const handleCompleteFix = (fixType) => {
        setCompletedFixes(prev => ({ ...prev, [fixType]: true }))
        localStorage.setItem(`fix_completed_${fixType}`, 'true')
        closeFix()
    }

    const handleSaveProgress = async () => {
        if (!user) {
            navigate('/auth', { state: { from: '/results' } })
            return
        }
        setIsSaving(true)
        try {
            const { error } = await supabase.from('audits').insert([{
                user_id: user.id,
                job_title: analysisResult?.jobTitleDetected || "Detected Role",
                overall_score: analysisResult?.overallScore || 60,
                full_report: {
                    type: 'linkedin',
                    completedFixes,
                    scores: { headline: 72, summary: 75, experience: 70 },
                    presetUsed: analysisResult?.presetUsed
                }
            }])
            if (error) throw error
            navigate('/home')
        } catch (error) {
            console.error('Error:', error)
            alert('Error saving: ' + error.message)
        } finally {
            setIsSaving(false)
        }
    }

    const menuItems = [
        { id: 'overview', label: 'Overview', icon: '📊' },
        { id: 'headline', label: 'Headline', icon: '📝' },
        { id: 'summary', label: 'Summary', icon: '📄' },
        { id: 'experience', label: 'Experience', icon: '💼' },
        { id: 'education', label: 'Education', icon: '🎓' },
        { id: 'skills', label: 'Skills & Keywords', icon: '⚡' }, // Renamed from Other
    ]


    // Render content helper
    const renderContent = () => {
        if (!contextData) return null

        const currentScore = activeSection === 'overview' ? (analysisResult?.overallScore || 0) :
            activeSection === 'headline' ? (completedFixes.headline ? 90 : 45) :
                activeSection === 'summary' ? (completedFixes.summary ? 85 : 50) :
                    activeSection === 'experience' ? (completedFixes.experience ? 88 : 60) : 0;

        switch (activeSection) {
            case 'overview':
                return (
                    <div className="card" style={{ padding: '2rem' }}>
                        <div className="content-header">
                            <div>
                                <h2 className="content-title">Executive Summary</h2>
                                <p className="content-subtitle">Recruiter's first impression of your profile.</p>
                            </div>
                        </div>

                        {/* 1. RECRUITER QUICK SCAN (NEW) */}
                        <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '0.75rem', marginBottom: '2rem', border: '1px solid #e2e8f0' }}>
                            <h4 style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem', textTransform: 'uppercase' }}>Recruiter Quick Scan</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                                <div>
                                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Experience Level</div>
                                    <div style={{ fontWeight: '600', color: '#0f172a' }}>Mid-Senior (8 Years)</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Industry</div>
                                    <div style={{ fontWeight: '600', color: '#0f172a' }}>Pharma / Tech</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Latest Role</div>
                                    <div style={{ fontWeight: '600', color: '#0f172a' }}>{analysisResult?.jobTitleDetected}</div>
                                </div>
                            </div>
                            <hr style={{ margin: '1.5rem 0', border: 'none', borderTop: '1px solid #e2e8f0' }} />
                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ color: '#16a34a', fontWeight: '600', marginBottom: '0.5rem' }}>✅ Strengths</div>
                                    <ul style={{ fontSize: '0.9rem', color: '#475569', paddingLeft: '1.2rem', margin: 0 }}>
                                        {analysisResult?.metadata?.metricsFound > 0 ? (
                                            <li>Detected {analysisResult.metadata.metricsFound} quantifiable achievements</li>
                                        ) : (
                                            <li>Clear career progression</li>
                                        )}
                                        {analysisResult?.scores?.headline > 80 && <li>Highly optimized headline</li>}
                                        <li>Professional formatting</li>
                                    </ul>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ color: '#ea580c', fontWeight: '600', marginBottom: '0.5rem' }}>⚠️ Areas to Improve</div>
                                    <ul style={{ fontSize: '0.9rem', color: '#475569', paddingLeft: '1.2rem', margin: 0 }}>
                                        {analysisResult?.metadata?.weakPhrasesFound > 0 && (
                                            <li>Remove {analysisResult.metadata.weakPhrasesFound} passive/weak phrases</li>
                                        )}
                                        {analysisResult?.scores?.summary < 70 && <li>Summary needs more keywords</li>}
                                        {analysisResult?.metadata?.metricsFound === 0 && <li>Add more metrics (%, $, #)</li>}
                                    </ul>
                                </div>
                            </div>
                        </div>


                        {/* 2. PRIORITY FIXES (Layout Fixed) */}
                        <div className="results-section">
                            <h3 className="section-heading-small" style={{ marginBottom: '1rem' }}>Priority Action Items</h3>
                            <div className="impact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                {['headline', 'summary', 'experience'].map(type => (
                                    <div
                                        key={type}
                                        onClick={() => setActiveSection(type)}
                                        className={`impact-card ${completedFixes[type] ? 'completed-card' : ''}`}
                                        style={{
                                            border: '1px solid #e2e8f0', padding: '1.25rem', borderRadius: '0.75rem', background: '#fff',
                                            borderTop: completedFixes[type] ? '4px solid #16a34a' : '4px solid #ef4444',
                                            cursor: 'pointer', transition: 'transform 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                            <span style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '0.75rem', color: '#64748b' }}>{type}</span>
                                        </div>
                                        <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>
                                            {type === 'headline' ? 'Invisible Profile' : (type === 'summary' ? 'Weak Pitch' : 'Task List')}
                                        </h4>
                                        <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1rem', lineHeight: '1.4' }}>
                                            {type === 'headline' ? 'High impact on search visibility.' : (type === 'summary' ? 'First thing recruiters read.' : 'Fails to show impact.')}
                                        </p>

                                        <div style={{ fontSize: '0.85rem', fontWeight: '600', color: completedFixes[type] ? '#16a34a' : '#2563eb' }}>
                                            {completedFixes[type] ? '✓ Resolved' : 'Review Details →'}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )

            case 'headline':
            case 'summary':
            case 'experience':
                const sectionData = contextData[activeSection];
                return (
                    <div className="card" style={{ padding: '2rem' }}>
                        <div className="content-header" style={{ marginBottom: '2rem' }}>
                            <h2 className="content-title" style={{ textTransform: 'capitalize' }}>{activeSection} Analysis</h2>
                            <p className="content-subtitle">{sectionData?.problem || "Detailed breakdown of your profile section."}</p>
                        </div>

                        {/* Analysis Comparison */}
                        <div className="analysis-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                            <div className="analysis-column" style={{ background: '#fff1f2', padding: '1.5rem', borderRadius: '0.75rem' }}>
                                <h4 style={{ color: '#be123c', marginBottom: '1rem' }}>🚫 Current Issues</h4>
                                <ul style={{ color: '#881337', paddingLeft: '1.2rem', fontSize: '0.95rem' }}>
                                    {sectionData?.whyItMatters.map((item, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>)}
                                </ul>
                            </div>
                            <div className="analysis-column" style={{ background: '#f0fdf4', padding: '1.5rem', borderRadius: '0.75rem' }}>
                                <h4 style={{ color: '#15803d', marginBottom: '1rem' }}>✨ AI Recommendation</h4>
                                <ul style={{ color: '#14532d', paddingLeft: '1.2rem', fontSize: '0.95rem' }}>
                                    {sectionData?.guidance.map((item, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>)}
                                </ul>
                            </div>
                        </div>

                        {/* Fix Action Area */}
                        <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '0.75rem', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Ready to improve your {activeSection}?</h3>
                            <p style={{ color: '#64748b', marginBottom: '1.5rem', maxWidth: '600px', margin: '0 auto 1.5rem auto' }}>
                                We have generated a tailored suggestion based on successful profiles in your industry.
                            </p>
                            <button
                                onClick={() => openFix(activeSection)}
                                className="btn-primary-large"
                                style={{ padding: '0.8rem 2rem' }}
                            >
                                {completedFixes[activeSection] ? 'View Improvement' : `Fix ${activeSection} Now`}
                            </button>
                        </div>
                    </div>
                )

            case 'education':
            case 'skills': // Changed from 'other'
                const isEducation = activeSection === 'education';
                const premiumTitle = isEducation ? "Education Analysis" : "Skills Gap Analysis";
                const premiumDesc = isEducation
                    ? "See how your academic background stacks up against top candidates in your field."
                    : "Discover which critical skills are missing from your profile compared to job descriptions.";

                return (
                    <div className="card" style={{ padding: '2rem', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                        <div style={{ maxWidth: '400px' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Unlock {premiumTitle}</h3>
                            <p style={{ color: '#64748b', marginBottom: '2rem' }}>
                                {premiumDesc} <br /><br />
                                <strong>Upgrade to Pro</strong> to see the full list of missing keywords/schools.
                            </p>
                            <button className="btn-primary-large" style={{ width: '100%' }}>Upgrade ($19/mo)</button>
                        </div>
                    </div>
                )
            default:
                return <div>Select a section</div>
        }
    }


    if (!analysisResult) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f4f6', color: '#64748b' }}>Running detailed analysis...</div>

    return (
        <div className="hub-wrapper"> {/* Reusing Hub wrapper for consistent background */}

            {/* 1. GLOBAL NAVBAR (Matches HubPage) */}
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

                    {/* NEW: Products Dropdown */}
                    <div className="nav-item-dropdown">
                        <span className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
                            Products <span style={{ fontSize: '0.7em', marginTop: '2px' }}>▼</span>
                        </span>

                        <div className="dropdown-content">
                            <Link to="/results">LinkedIn Optimization</Link>
                            <Link to="/resume-scanner">Resume Scanner</Link>
                        </div>

                    </div>

                    <span className="nav-link active">Analysis Results</span>
                </div>


                <div className="nav-user">
                    {user ? (
                        <button
                            className="btn-primary"
                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                            onClick={handleSaveProgress}
                            disabled={isSaving}
                        >
                            {isSaving ? "Saving..." : "Save Report"}
                        </button>
                    ) : (
                        <Link to="/auth" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', textDecoration: 'none', color: '#0f172a', fontWeight: '600' }}>Login to Save</Link>
                    )}
                </div>
            </nav>

            {/* 2. RESULTS CONTAINER */}
            <div className="hub-container" style={{ marginTop: '2rem' }}>

                <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.9rem' }}>
                    <Link to="/home" style={{ color: '#64748b', textDecoration: 'none' }}>Dashboard</Link>
                    <span>/</span>
                    <span style={{ color: '#0f172a', fontWeight: '500' }}>Analysis Report</span>
                </div>

                <div className="dashboard-grid" style={{ gridTemplateColumns: '300px 1fr' }}> {/* 1:3 Layout */}

                    {/* LEFT: NAVIGATION & SCORE */}
                    <aside className="dashboard-sidebar-col">
                        {/* Score Card */}
                        <div className="card" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                            <div style={{
                                width: '120px', height: '120px',
                                borderRadius: '50%', background: '#f8fafc', border: '8px solid #0f172a',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 1rem auto',
                                fontSize: '2.5rem', fontWeight: '800', color: '#0f172a',
                                transition: 'all 0.3s ease'
                            }}>
                                {/* DYNAMIC SCORE: Overall or Section Specific */}
                                {activeSection === 'overview' ? (analysisResult?.overallScore || 0) :
                                    activeSection === 'headline' ? (completedFixes.headline ? 90 : 45) :
                                        activeSection === 'summary' ? (completedFixes.summary ? 85 : 50) :
                                            activeSection === 'experience' ? (completedFixes.experience ? 88 : 60) :
                                                (analysisResult?.overallScore || 0) // Default fallback
                                }
                            </div>

                            <h3 style={{ margin: '0', color: '#64748b', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                {activeSection === 'overview' ? 'Overall Data Score' : `${activeSection} Score`}
                            </h3>

                            <div style={{ marginTop: '1.5rem', textAlign: 'left' }}>
                                <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.5rem' }}>Match Potential</div>
                                <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                                    <div style={{
                                        width: `${activeSection === 'overview' ? (analysisResult?.overallScore || 0) :
                                            activeSection === 'headline' ? (completedFixes.headline ? 90 : 45) :
                                                activeSection === 'summary' ? (completedFixes.summary ? 85 : 50) :
                                                    activeSection === 'experience' ? (completedFixes.experience ? 88 : 60) :
                                                        (analysisResult?.overallScore || 0)
                                            }%`,
                                        height: '100%',
                                        background: '#0f172a',
                                        borderRadius: '3px',
                                        transition: 'width 0.5s ease'
                                    }}></div>
                                </div>
                            </div>
                        </div>

                        {/* Menu Navigation */}
                        <div className="card" style={{ padding: '0.5rem' }}>
                            {menuItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveSection(item.id)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '0.75rem',
                                        width: '100%', padding: '1rem',
                                        background: activeSection === item.id ? '#f1f5f9' : 'transparent',
                                        border: 'none', borderRadius: '0.5rem',
                                        textAlign: 'left', cursor: 'pointer',
                                        color: activeSection === item.id ? '#0f172a' : '#64748b',
                                        fontWeight: activeSection === item.id ? '600' : '500',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    <span>{item.icon}</span>
                                    {item.label}
                                    {completedFixes[item.id] && <span style={{ marginLeft: 'auto', color: '#16a34a', fontSize: '0.8rem' }}>✓</span>}
                                </button>
                            ))}
                        </div>
                    </aside>

                    {/* RIGHT: MAIN CONTENT */}
                    <main className="dashboard-main-col">
                        {renderContent()}
                    </main>
                </div>
            </div>

            {/* Inline Fix Panel Overlay (Same as before) */}
            {activeFix && (
                <FixPanel
                    fixType={activeFix}
                    data={contextData[activeFix]}
                    onClose={closeFix}
                    onComplete={() => handleCompleteFix(activeFix)}
                />
            )}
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
