import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './HubPage.css'
import '../App.css'



function HubPage() {
    // Determine initial score
    const [linkedInScore, setLinkedInScore] = useState(0)
    const [fixesDone, setFixesDone] = useState(0)
    const [latestAudit, setLatestAudit] = useState(null)
    const [resumeAudit, setResumeAudit] = useState(null)
    const [resumeScore, setResumeScore] = useState(0)
    const [loading, setLoading] = useState(true)
    const [isProModalOpen, setIsProModalOpen] = useState(false)
    const navigate = useNavigate()




    const loadLocalData = () => {
        let done = 0
        if (localStorage.getItem('fix_completed_headline') === 'true') done++
        if (localStorage.getItem('fix_completed_summary') === 'true') done++
        if (localStorage.getItem('fix_completed_experience') === 'true') done++
        setFixesDone(done)

        // Simüle edilmiş bir audit objesi oluştur
        if (localStorage.getItem('jobTitle')) {
            setLatestAudit({
                job_title: localStorage.getItem('jobTitle'),
                overall_score: done === 3 ? 88 : (done > 0 ? 70 : 62),
                created_at: new Date().toISOString()
            })
        }

        if (done === 3) setLinkedInScore(88)
        else if (done > 0) setLinkedInScore(70)
        else setLinkedInScore(62) // Default start

        const savedResumeScore = localStorage.getItem('resumeScore')
        if (savedResumeScore) setResumeScore(parseInt(savedResumeScore))
    }

    const handleLogout = async () => {
        await supabase.auth.signOut()
        navigate('/')
    }

    useEffect(() => {

        const fetchData = async () => {
            try {
                setLoading(true)

                // 1. Kullanıcıyı al
                const { data } = await supabase.auth.getUser()
                const user = data?.user

                if (!user) {
                    // Sadece local veriyi göster (eğer giriş yapılmamışsa)
                    loadLocalData()
                    return
                }

                // 2. LinkedIn Auditunu Çek
                const { data: linkedinAudits } = await supabase
                    .from('audits')
                    .select('*')
                    .eq('user_id', user.id)
                    .not('full_report->type', 'eq', 'resume') // Resume olmayanları al
                    .order('created_at', { ascending: false })
                    .limit(1)

                if (linkedinAudits && linkedinAudits.length > 0) {
                    const lAudit = linkedinAudits[0]
                    setLinkedInScore(lAudit.overall_score || 0)
                    if (lAudit.full_report && lAudit.full_report.completedFixes) {
                        setFixesDone(Object.keys(lAudit.full_report.completedFixes).length)
                    }
                    setLatestAudit(lAudit)
                } else {
                    loadLocalData()
                }

                // 3. Resume Auditunu Çek
                const { data: resumeAudits } = await supabase
                    .from('audits')
                    .select('*')
                    .eq('user_id', user.id)
                    .eq('full_report->type', 'resume') // Sadece resume olanları al
                    .order('created_at', { ascending: false })
                    .limit(1)

                if (resumeAudits && resumeAudits.length > 0) {
                    const rAudit = resumeAudits[0]
                    setResumeScore(rAudit.overall_score || 0)
                    setResumeAudit(rAudit)
                }

            } catch (err) {
                console.error("Fetch data error:", err)
                loadLocalData()
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    const newsItems = React.useMemo(() => {
        const title = latestAudit?.job_title || localStorage.getItem('jobTitle') || "";
        const t = (title || "").toLowerCase();
        if (t.includes('software') || t.includes('developer')) {
            return [
                { source: 'TechCrunch', title: 'Why Senior Engineers are moving to AI startups in 2025', url: '#' },
                { source: 'React Blog', title: 'Understanding React Server Components', url: '#' },
                { source: 'HackerNews', title: 'The state of Remote Work in Big Tech', url: '#' }
            ];
        } else {
            return [
                { source: 'HBR', title: 'Negotiating your salary in a tough market', url: '#' },
                { source: 'Forbes', title: 'The top 10 skills employers want in 2025', url: '#' },
                { source: 'Business Insider', title: 'Productivity hacks for hybrid workers', url: '#' }
            ];
        }
    }, [latestAudit]);

    if (loading) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f4f6' }}>
                <div style={{ fontSize: '1.2rem', color: '#64748b' }}>Loading dashboard...</div>
            </div>
        )
    }

    return (
        <div className="hub-wrapper">

            {/* 1. GLOBAL NAVIGATION BAR */}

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
                    <Link to="/home" className="nav-link active">Dashboard</Link>

                    {/* NEW: Products Dropdown */}
                    <div className="nav-item-dropdown">
                        <span className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            Products <span style={{ fontSize: '0.7em', marginTop: '2px' }}>▼</span>
                        </span>

                        <div className="dropdown-content">
                            <Link to="/results">LinkedIn Optimization</Link>
                            <Link to="/resume-scanner">Resume Scanner</Link>
                        </div>

                    </div>

                    <a href="#" className="nav-link">Resources</a>
                </div>


                <div className="nav-user">
                    <button onClick={() => setIsProModalOpen(true)} className="btn-pro">
                        Go Pro
                    </button>
                    <button className="btn-outline" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }} onClick={handleLogout}>
                        Sign Out
                    </button>
                    <div style={{ width: '36px', height: '36px', background: '#cbd5e1', borderRadius: '50%' }}></div>
                </div>
            </nav>

            {/* 2. MAIN DASHBOARD CONTAINER */}
            <div className="hub-container" style={{ marginTop: '2rem' }}>

                <div className="dashboard-grid" style={{ gridTemplateColumns: '400px 1fr', gap: '2.5rem' }}>

                    {/* LEFT COLUMN: Welcome + Industry Pulse */}
                    <aside className="dashboard-sidebar-col" style={{ width: '100%' }}>
                        {/* Welcome Section (Moved Here) */}
                        <div style={{ marginBottom: '2.5rem' }}>
                            <h1 className="welcome-title" style={{ textAlign: 'left', marginBottom: '0.5rem', fontSize: '2rem' }}>Good evening, Ali.</h1>
                            <p className="welcome-subtitle" style={{ textAlign: 'left', margin: 0 }}>Here is your daily career digest.</p>
                        </div>


                        {/* INDUSTRY PULSE WIDGET */}
                        <div className="widget-card">
                            <div className="widget-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>Industry Pulse</span>
                            </div>

                            <div className="tools-list">
                                {newsItems.map((news, index) => (
                                    <a key={index} href={news.url} className="tool-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.25rem', padding: '1rem', background: 'white', border: '1px solid #e2e8f0' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                            <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>
                                                {news.source}
                                            </div>
                                            <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                                                {index === 0 ? '2h ago' : (index === 1 ? '5h ago' : 'Yesterday')}
                                            </div>
                                        </div>
                                        <div style={{ fontSize: '0.9rem', lineHeight: '1.4', color: '#334155' }}>
                                            {news.title}
                                        </div>
                                    </a>
                                ))}
                            </div>
                            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                                <a href="#" style={{ fontSize: '0.8rem', color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>View All Trends →</a>
                            </div>
                        </div>

                    </aside>


                    {/* RIGHT COLUMN: Performance Dashboard */}
                    <main className="dashboard-main-col" style={{ width: '100%' }}>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>Performance Overview</h3>
                        </div>


                        {/* 1. LATEST ANALYSIS CARD (LinkedIn) */}
                        {latestAudit ? (
                            <div className="card analysis-highlight" style={{ marginBottom: '1.5rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                                <div className="card-header">
                                    <div className="card-title">
                                        <div className="card-icon" style={{ background: '#0f172a', color: 'white' }}>in</div>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
                                                LinkedIn Optimization
                                            </span>
                                            <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '400' }}>
                                                Role: {latestAudit.full_report?.presetUsed?.role || latestAudit.job_title}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="score-display">
                                        <div className="score-big">{latestAudit.overall_score}</div>
                                        <div className="score-label">Excellent</div>
                                    </div>
                                </div>

                                {/* KPI / SECTION SCORES */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(3, 1fr)',
                                    gap: '1rem',
                                    marginTop: '1.5rem',
                                    paddingTop: '1.5rem',
                                    borderTop: '1px solid #f1f5f9'
                                }}>
                                    {['Headline', 'Summary', 'Experience'].map((kpi) => {
                                        const kpiKey = kpi.toLowerCase();
                                        const savedScore = latestAudit.full_report?.scores?.[kpiKey];
                                        let kpiScore = savedScore ? Math.round(savedScore / 10) : Math.min(10, Math.round((latestAudit.overall_score / 10) + (Math.random() * 2 - 1)));
                                        if (kpiScore > 9 && !savedScore) kpiScore = 9;

                                        return (
                                            <div key={kpi} style={{ textAlign: 'center' }}>
                                                <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                                    {kpi}
                                                </div>
                                                <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px', overflow: 'hidden', marginBottom: '0.25rem' }}>
                                                    <div style={{ width: `${kpiScore * 10}%`, height: '100%', background: kpiScore >= 7 ? '#10b981' : (kpiScore >= 5 ? '#f59e0b' : '#ef4444'), borderRadius: '3px' }}></div>
                                                </div>
                                                <div style={{ fontWeight: '700', color: '#334155', fontSize: '0.9rem' }}>{kpiScore}/10</div>
                                            </div>
                                        )
                                    })}
                                </div>
                                <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                                    <Link to="/results" style={{ fontSize: '0.9rem', color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>View Detailed Report →</Link>
                                </div>
                            </div>
                        ) : (
                            // Empty State
                            <div className="card" style={{ padding: '2rem', textAlign: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ marginBottom: '0.5rem' }}>No Analysis Yet</h3>
                                <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>Start your first LinkedIn audit to see your score.</p>
                                <Link to="/input" className="btn-primary">Start Analysis</Link>
                            </div>
                        )}


                        {/* 2. RESUME SCANNER CARD (Dynamic) */}
                        <div className="card" style={{ padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e2e8f0' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{
                                    width: '60px', height: '60px',
                                    borderRadius: '12px', background: '#f1f5f9',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.75rem'
                                }}>
                                    📄
                                </div>
                                <div>
                                    <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem' }}>Resume Scanner</h3>
                                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>ATS Compatibility Check</p>
                                    <div style={{ display: 'inline-block', marginTop: '0.5rem', padding: '2px 8px', background: resumeScore > 0 ? '#f0fdf4' : '#f8fafc', border: '1px solid', borderColor: resumeScore > 0 ? '#bbf7d0' : '#e2e8f0', borderRadius: '4px', fontSize: '0.75rem', color: resumeScore > 0 ? '#166534' : '#64748b', fontWeight: 'bold' }}>
                                        {resumeScore > 0 ? 'Analysis Active' : 'Waiting for Upload'}
                                    </div>
                                </div>
                            </div>

                            <div style={{ textAlign: 'right' }}>
                                {resumeScore > 0 ? (
                                    <>
                                        <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', lineHeight: '1' }}>{resumeScore}<span style={{ fontSize: '1rem', color: '#94a3b8', fontWeight: '400' }}>/100</span></div>
                                        <Link to="/resume-scanner" className="btn-outline" style={{ marginTop: '0.5rem', padding: '0.4rem 1rem', fontSize: '0.85rem', display: 'inline-block', textDecoration: 'none' }}>View Detailed Report</Link>
                                    </>
                                ) : (
                                    <Link to="/resume-scanner" className="btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', textDecoration: 'none' }}>Scan Resume</Link>
                                )}
                            </div>
                        </div>

                    </main>
                </div>


            </div>

            {/* PRO MODAL POPUP */}
            {isProModalOpen && (
                <div className="modal-overlay" onClick={() => setIsProModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setIsProModalOpen(false)}>×</button>

                        <div className="modal-left">
                            <h2 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '0.5rem' }}>Upgrade to CareerAgent Pro</h2>
                            <p style={{ color: '#64748b', marginBottom: '2rem' }}>
                                Pro has everything you need to land your dream job faster.
                            </p>

                            <h4 style={{ fontSize: '1rem', color: '#0f172a', marginBottom: '1rem' }}>Here's what you'll get with Pro:</h4>

                            <ul className="benefit-list">
                                <li className="benefit-item">
                                    <span className="benefit-icon">⚡</span>
                                    <div>
                                        <strong>Unlock your entire analysis.</strong> Fix all identified issues before a recruiter sees them.
                                    </div>
                                </li>
                                <li className="benefit-item">
                                    <span className="benefit-icon">📄</span>
                                    <div>
                                        <strong>Unlimited Resume Scans.</strong> Tailor your resume for every single job application to beat the ATS.
                                    </div>
                                </li>
                                <li className="benefit-item">
                                    <span className="benefit-icon">🎯</span>
                                    <div>
                                        <strong>Personalized Action Plan.</strong> Get a step-by-step roadmap to improve your profile score to 90+.
                                    </div>
                                </li>
                                <li className="benefit-item">
                                    <span className="benefit-icon">🤖</span>
                                    <div>
                                        <strong>AI Career Coach.</strong> Chat with our advanced AI to rewrite your summary, experience, and cover letters.
                                    </div>
                                </li>
                            </ul>

                            <div className="special-offer-box">
                                <span>🏷️</span>
                                <strong>Limited Time Offer:</strong> Try Pro risk-free for 7 days.
                            </div>
                        </div>

                        <div className="modal-right">
                            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem' }}>Your Current Score</div>
                                <div style={{ fontSize: '3rem', fontWeight: '800', color: '#ef4444' }}>{latestAudit?.overall_score || 45}</div>
                                <div style={{ fontSize: '0.8rem', color: '#ef4444', fontWeight: '600', textTransform: 'uppercase' }}>Needs Improvement</div>
                            </div>

                            <div style={{ fontSize: '2rem', color: '#cbd5e1', marginBottom: '2rem' }}>↓</div>

                            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                                <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem' }}>After Pro Optimization</div>
                                <div style={{ fontSize: '3rem', fontWeight: '800', color: '#16a34a' }}>92</div>
                                <div style={{ fontSize: '0.8rem', color: '#16a34a', fontWeight: '600', textTransform: 'uppercase' }}>Top 5% Candidate</div>
                            </div>

                            <div className="trust-badge" style={{ marginBottom: '1.5rem' }}>
                                <span>★</span> Trustpilot 4.9/5
                            </div>

                            <button className="btn-pro" style={{ width: '100%', fontSize: '1.1rem', padding: '1rem', textAlign: 'center' }}>
                                Upgrade to Pro ($19/mo)
                            </button>
                            <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '1rem' }}>
                                Cancel anytime. No hidden fees.
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default HubPage
