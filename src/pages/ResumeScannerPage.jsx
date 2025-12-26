
import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './HubPage.css'
import '../App.css'

function ResumeScannerPage() {
    const [searchParams] = useSearchParams()
    const urlStep = searchParams.get('step')

    const [step, setStep] = useState(urlStep || 'level') // level, upload, analyzing, report
    const [selectedLevel, setSelectedLevel] = useState(null)
    const [analysisSteps, setAnalysisSteps] = useState([])
    const [activeTab, setActiveTab] = useState('overview')
    const [isProModalOpen, setIsProModalOpen] = useState(false)
    const [isMagicModalOpen, setIsMagicModalOpen] = useState(false)
    const [magicStep, setMagicStep] = useState('process') // process, result
    const fileInputRef = useRef(null)
    const navigate = useNavigate()

    // Mock Data for the Report
    const reportData = {
        score: 74,
        metrics: [
            { label: 'ATS Score', score: 82, color: '#10b981' },
            { label: 'Impact', score: 65, color: '#f59e0b' },
            { label: 'Brevity', score: 90, color: '#10b981' },
            { label: 'Style', score: 58, color: '#ef4444' }
        ],
        checks: {
            bullet_points: {
                title: 'Impactful Bullet Points',
                status: 'critical',
                problem: 'Your bullet points are mostly task-based rather than achievement-based.',
                before: 'Help to ensure process alignment between commercial, operations, finance and human resources teams.',
                after: 'Cross-functionally aligned 4 departments (Sales, Ops, Finance, HR) to streamline processing, reducing operational overhead by 15%.',
                tip: 'Start with a strong action verb and include a metric (%, $, #) to show scale.'
            },
            skills: {
                title: 'ATS Keywords',
                status: 'good',
                problem: 'Good keyword density detected.',
                found: ['React', 'Node.js', 'System Design', 'Agile', 'Cloud Architecture'],
                missing: ['CI/CD', 'Kubernetes', 'Redis']
            },
            header: {
                title: 'Header & Contact',
                status: 'warning',
                problem: 'Missing a professional LinkedIn URL and location.',
                tip: 'Recruiters often search for candidates by location first. Ensure your City/State is visible.'
            }
        }
    }

    // Auto-save when analysis finishes
    useEffect(() => {
        const syncToSupabase = async () => {
            if (step === 'report') {
                // Local save
                localStorage.setItem('resumeScore', reportData.score);
                localStorage.setItem('resumeMetrics', JSON.stringify(reportData.metrics));
                localStorage.setItem('lastResumeScan', new Date().toISOString());

                // Supabase sync
                const { data: { user } } = await supabase.auth.getUser();
                if (user) {
                    try {
                        const { error } = await supabase.from('audits').insert([{
                            user_id: user.id,
                            job_title: "Resume Analysis - " + (selectedLevel || "General"),
                            overall_score: reportData.score,
                            full_report: {
                                type: 'resume',
                                metrics: reportData.metrics,
                                checks: reportData.checks,
                                level: selectedLevel
                            }
                        }]);
                        if (error) throw error;
                        console.log("Resume report synced to Supabase");
                    } catch (err) {
                        console.error("Supabase sync error:", err);
                    }
                }
            }
        };

        syncToSupabase();
    }, [step]);

    const handleFileUpload = (e) => {
        if (e.target.files && e.target.files[0]) {
            setStep('analyzing')
        }
    }

    useEffect(() => {
        if (step === 'analyzing') {
            const steps = [1, 2, 3, 4]
            let counter = 0
            const interval = setInterval(() => {
                if (counter < steps.length) {
                    setAnalysisSteps(prev => [...prev, steps[counter]])
                    counter++
                } else {
                    clearInterval(interval)
                    setTimeout(() => setStep('report'), 500)
                }
            }, 800)
            return () => clearInterval(interval)
        }
    }, [step])

    useEffect(() => {
        if (isMagicModalOpen && magicStep === 'process') {
            const timer = setTimeout(() => {
                setMagicStep('result')
            }, 2500)
            return () => clearTimeout(timer)
        }
    }, [isMagicModalOpen, magicStep])

    const renderMagicModal = () => (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(15, 23, 42, 0.8)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', zIndex: 1000, padding: '1rem',
            backdropFilter: 'blur(4px)'
        }}>
            <div className="card" style={{ maxWidth: '600px', width: '100%', padding: '2.5rem', textAlign: 'center', animation: 'slideUp 0.3s ease-out' }}>
                {magicStep === 'process' ? (
                    <>
                        <div className="spinner-small" style={{ width: '50px', height: '50px', margin: '0 auto 2rem auto', border: '3px solid #f1f5f9', borderTop: '3px solid #2563eb' }}></div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>Magic Rewrite in Progress...</h2>
                        <p style={{ color: '#64748b' }}>Our AI is enhancing your bullet points for maximum impact.</p>
                    </>
                ) : (
                    <>
                        <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>✨</div>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '1rem' }}>Rewrite Complete!</h2>
                        <p style={{ color: '#64748b', marginBottom: '2rem' }}>We've optimized your bullet points to focus on metrics and achievements.</p>

                        <div style={{ textAlign: 'left', background: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
                            <div style={{ fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', color: '#64748b', marginBottom: '0.5rem' }}>AI Suggested Preview</div>
                            <p style={{ margin: 0, color: '#0f172a', fontStyle: 'italic', lineHeight: '1.6' }}>
                                "Spearheaded the integration of 4 major functional departments, resulting in a 15% reduction in cross-team friction and 20% faster project delivery cycles."
                            </p>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn-primary" style={{ flex: 1 }} onClick={() => setIsMagicModalOpen(false)}>Copy and Close</button>
                            <Link to="/home" className="btn-outline" style={{ flex: 1, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Go to Dashboard</Link>
                        </div>
                    </>
                )}
            </div>
        </div>
    )

    const renderLevelSelection = () => (
        <div style={{ textAlign: 'center', maxWidth: '800px', width: '100%', animation: 'fadeIn 0.5s ease-out' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#0f172a', fontWeight: '800' }}>What best describes you?</h2>
            <p style={{ color: '#64748b', marginBottom: '3rem', fontSize: '1.1rem' }}>Our AI will use this to personalize your resume review to you.</p>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {[
                    { id: 'entry', label: 'Entry-level', desc: 'Students & recent graduates. Less than 2 years of experience.', icon: '🎓' },
                    { id: 'mid', label: 'Mid-level', desc: 'You have between 2 and 10 years of relevant work experience.', icon: '🏢' },
                    { id: 'senior', label: 'Senior-level', desc: 'You have more than 10 years of relevant work experience.', icon: '👔' }
                ].map(level => (
                    <div key={level.id} onClick={() => { setSelectedLevel(level.id); setStep('upload') }}
                        className="card"
                        style={{
                            textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between',
                            alignItems: 'center', padding: '1.5rem', margin: 0, border: '1px solid #e2e8f0'
                        }}
                    >
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                                <span style={{ fontSize: '1.5rem' }}>{level.icon}</span>
                                <strong style={{ fontSize: '1.2rem', color: '#0f172a' }}>{level.label}</strong>
                            </div>
                            <p style={{ margin: 0, color: '#64748b' }}>{level.desc}</p>
                        </div>
                        <button className="btn-outline">SELECT</button>
                    </div>
                ))}
            </div>
        </div>
    )

    const renderUpload = () => (
        <div style={{ textAlign: 'center', maxWidth: '700px', width: '100%', animation: 'fadeIn 0.5s ease-out' }}>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem', color: '#0f172a', fontWeight: '800' }}>Upload Your Resume</h2>
            <p style={{ color: '#64748b', marginBottom: '3rem' }}>
                Targeting: <strong style={{ color: '#0f172a' }}>{selectedLevel === 'entry' ? 'Entry-level' : (selectedLevel === 'mid' ? 'Mid-level' : 'Senior-level')}</strong>
                <span style={{ marginLeft: '1rem', color: '#2563eb', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 'bold' }} onClick={() => setStep('level')}>Change</span>
            </p>

            <div
                onClick={() => fileInputRef.current?.click()}
                style={{
                    border: '3px dashed #cbd5e1', borderRadius: '1.5rem', padding: '5rem 2rem',
                    background: 'white', cursor: 'pointer', display: 'flex', flexDirection: 'column',
                    alignItems: 'center', gap: '1.5rem', transition: 'all 0.3s ease'
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#2563eb'; e.currentTarget.style.background = '#f8fafc'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.background = 'white'; }}
            >
                <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept=".pdf,.doc,.docx" onChange={handleFileUpload} />
                <div style={{ width: '100px', height: '100px', background: '#eff6ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
                    📄
                </div>
                <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#0f172a' }}>Drop your resume here</h3>
                    <p style={{ color: '#64748b' }}>PDF or Word documents. Maximum 2MB.</p>
                </div>
                <button className="btn-primary" style={{ marginTop: '1rem', padding: '0.75rem 2.5rem' }}>Choose File</button>
            </div>
        </div>
    )

    const renderAnalyzing = () => (
        <div style={{ textAlign: 'center', maxWidth: '500px', width: '100%' }}>
            <div style={{ marginBottom: '3rem' }}>
                <div className="spinner-small" style={{ width: '60px', height: '60px', margin: '0 auto 2rem auto', border: '4px solid #f3f4f6', borderTop: '4px solid #2563eb' }}></div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>Analyzing Resume...</h2>
                <p style={{ color: '#64748b' }}>Our AI is scanning your content for ATS compatibility.</p>
            </div>

            <div style={{ textAlign: 'left', background: 'white', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
                {[
                    { id: 1, text: 'Scanning structure & formatting...' },
                    { id: 2, text: 'Extracting skills and keywords...' },
                    { id: 3, text: 'Measuring bullet point impact...' },
                    { id: 4, text: 'Calculating ATS score...' }
                ].map(s => (
                    <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem', opacity: analysisSteps.includes(s.id) ? 1 : 0.2, transition: 'all 0.4s' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: analysisSteps.includes(s.id) ? '#10b981' : '#cbd5e1', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>
                            {analysisSteps.includes(s.id) ? '✓' : ''}
                        </div>
                        <span style={{ fontWeight: '500', color: '#334155' }}>{s.text}</span>
                    </div>
                ))}
            </div>
        </div>
    )

    const renderReport = () => (
        <div className="hub-container" style={{ maxWidth: '1200px', marginTop: '1rem', animation: 'fadeIn 0.6s ease-out' }}>
            <div className="dashboard-grid" style={{ gridTemplateColumns: '300px 1fr', gap: '2rem' }}>

                {/* LEFT COLUMN: Summary & Navigation */}
                <aside>
                    <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem', marginBottom: '1.5rem', border: '2px solid #e2e8f0' }}>
                        <div style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Resume Score</div>
                        <div style={{ fontSize: '4rem', fontWeight: '900', color: '#0f172a', lineHeight: '1' }}>{reportData.score}</div>
                        <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', margin: '1.5rem 0 1rem 0', overflow: 'hidden' }}>
                            <div style={{ width: `${reportData.score}%`, height: '100%', background: '#f59e0b', borderRadius: '4px' }}></div>
                        </div>
                        <div style={{ color: '#f59e0b', fontWeight: '700', fontSize: '0.9rem' }}>Needs Improvement</div>
                    </div>

                    <div className="widget-card" style={{ padding: '0.5rem 0' }}>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            {[
                                { id: 'overview', label: 'Overview', icon: '📊' },
                                { id: 'impact', label: 'Impact & Results', icon: '🎯' },
                                { id: 'keywords', label: 'ATS Keywords', icon: '🔍' },
                                { id: 'formatting', label: 'Formatting', icon: '📏' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    style={{
                                        padding: '1rem 1.5rem', border: 'none', background: activeTab === tab.id ? '#eff6ff' : 'transparent',
                                        color: activeTab === tab.id ? '#2563eb' : '#64748b', textAlign: 'left', cursor: 'pointer',
                                        fontSize: '0.95rem', fontWeight: activeTab === tab.id ? '700' : '500', display: 'flex',
                                        alignItems: 'center', gap: '0.75rem', borderLeft: activeTab === tab.id ? '4px solid #2563eb' : '4px solid transparent'
                                    }}
                                >
                                    <span>{tab.icon}</span> {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={() => navigate('/home')}>
                        Back to Dashboard
                    </button>
                    <button className="btn-outline" style={{ width: '100%', marginTop: '0.75rem' }} onClick={() => setStep('level')}>
                        Scan New Resume
                    </button>
                </aside>

                {/* RIGHT COLUMN: Detailed Feedback */}
                <main>
                    {activeTab === 'overview' && (
                        <div>
                            <div className="card" style={{ marginBottom: '2rem', background: '#0f172a', color: 'white' }}>
                                <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'white' }}>AI Summary</h1>
                                <p style={{ color: '#94a3b8', lineHeight: '1.6', fontSize: '1.05rem', margin: 0 }}>
                                    Your resume is well-structured, but it lacks **quantifiable achievements**. Recruiters spend 6 seconds per resume;
                                    without visible impact (numbers, percentages), your profile is likely to be skipped.
                                </p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                                {reportData.metrics.map(m => (
                                    <div key={m.label} className="card" style={{ margin: 0, padding: '1.5rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                            <span style={{ fontWeight: '700', color: '#1e293b' }}>{m.label}</span>
                                            <span style={{ fontWeight: '800', color: m.color }}>{m.score}/100</span>
                                        </div>
                                        <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' }}>
                                            <div style={{ width: `${m.score}%`, height: '100%', background: m.color }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="card"
                                style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', border: '1px solid #fee2e2' }}
                                onClick={() => navigate('/resume-fix?context=bullet_points')}
                            >
                                <div style={{ background: '#fef2f2', padding: '1.5rem', borderBottom: '1px solid #fee2e2' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', fontWeight: '700', marginBottom: '0.5rem' }}>
                                        <span>⚠️</span> {reportData.checks.bullet_points.title}
                                    </div>
                                    <p style={{ margin: 0, color: '#991b1b', fontSize: '0.95rem' }}>{reportData.checks.bullet_points.problem}</p>
                                </div>
                                <div style={{ padding: '2rem' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.75rem' }}>Current</div>
                                            <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem', border: '1px dashed #cbd5e1', color: '#64748b', fontStyle: 'italic', fontSize: '0.9rem' }}>
                                                {reportData.checks.bullet_points.before}
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: '#10b981', marginBottom: '0.75rem' }}>Suggested Rewrite</div>
                                            <div style={{ padding: '1rem', background: '#f0fdf4', borderRadius: '0.5rem', border: '1px solid #bbf7d0', color: '#166534', fontWeight: '500', fontSize: '0.9rem' }}>
                                                {reportData.checks.bullet_points.after}
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: '2rem', textAlign: 'right' }}>
                                        <button
                                            className="btn-primary"
                                            style={{ padding: '0.6rem 2rem' }}
                                            onClick={(e) => { e.stopPropagation(); setIsMagicModalOpen(true); setMagicStep('process'); }}
                                        >
                                            🪄 Magic Rewrite
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'impact' && (
                        <div className="animate-fade-in">
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>Impact & Quantification Audit</h2>
                            <p style={{ color: '#64748b', marginBottom: '2rem' }}>We looked for numbers, percentages, and dollar amounts that prove your value.</p>

                            <div className="card" style={{ borderLeft: '5px solid #ef4444' }}>
                                <h4 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Low Density (Score: 35/100)</h4>
                                <p style={{ fontSize: '0.95rem' }}>Only 2 of your 15 bullet points contain quantifiable metrics. Recruiters want to see the scale of your achievements.</p>
                            </div>

                            <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
                                <div style={{ padding: '1rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}>
                                    <strong style={{ color: '#0f172a' }}>Missing: Scalability</strong>
                                    <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: '#64748b' }}>Try adding how many people you managed, or the budget size you handled.</p>
                                </div>
                                <div style={{ padding: '1rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}>
                                    <strong style={{ color: '#0f172a' }}>Missing: Efficiency Gains</strong>
                                    <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: '#64748b' }}>If you automated a process, how much time (%) was saved per week?</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'keywords' && (
                        <div className="animate-fade-in">
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>ATS Keyword Optimization</h2>
                            <p style={{ color: '#64748b', marginBottom: '2rem' }}>Comparing your resume against top skills for {selectedLevel} roles.</p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                <div>
                                    <h4 style={{ color: '#10b981', marginBottom: '1rem' }}>Found Keywords</h4>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        {reportData.checks.skills.found.map(s => (
                                            <span key={s} style={{ padding: '4px 12px', background: '#f0fdf4', color: '#166534', borderRadius: '50px', fontSize: '0.85rem', border: '1px solid #bbf7d0' }}>{s}</span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 style={{ color: '#f59e0b', marginBottom: '1rem' }}>Missing Keywords</h4>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        {reportData.checks.skills.missing.map(s => (
                                            <span key={s} style={{ padding: '4px 12px', background: '#fffbeb', color: '#92400e', borderRadius: '50px', fontSize: '0.85rem', border: '1px solid #fcd34d' }}>{s}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'formatting' && (
                        <div className="animate-fade-in">
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>Structure & Formatting</h2>
                            <p style={{ color: '#64748b', marginBottom: '2rem' }}>Checking if your file is readable by both humans and machines.</p>

                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem' }}>
                                    <span>File Format (PDF)</span>
                                    <span style={{ color: '#10b981', fontWeight: '700' }}>PASSED</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem' }}>
                                    <span>Section Headings</span>
                                    <span style={{ color: '#10b981', fontWeight: '700' }}>PASSED</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem' }}>
                                    <span>Contact Information</span>
                                    <span style={{ color: '#f59e0b', fontWeight: '700' }}>FIX REQUIRED</span>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )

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
                    <div className="nav-item-dropdown">
                        <span className="nav-link active" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
                            Products <span style={{ fontSize: '0.7em', marginTop: '2px' }}>▼</span>
                        </span>
                        <div className="dropdown-content">
                            <Link to="/results">LinkedIn Optimization</Link>
                            <Link to="/resume-scanner">Resume Scanner</Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="hub-container" style={{ display: step === 'report' ? 'block' : 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                {step === 'level' && renderLevelSelection()}
                {step === 'upload' && renderUpload()}
                {step === 'analyzing' && renderAnalyzing()}
                {step === 'report' && renderReport()}
            </div>

            {isMagicModalOpen && renderMagicModal()}
        </div>
    )
}

export default ResumeScannerPage
