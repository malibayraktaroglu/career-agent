import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'

function InputPage() {
    const navigate = useNavigate();
    const [jobTitle, setJobTitle] = useState(() => localStorage.getItem('jobTitle') || '');
    const [linkedinUrl, setLinkedinUrl] = useState(() => localStorage.getItem('linkedinUrl') || '');

    const isJobTitleValid = jobTitle.trim().length > 0;
    const isUrlValid = linkedinUrl.startsWith('https://www.linkedin.com/');
    const isValid = isJobTitleValid && isUrlValid;

    const handleJobTitleChange = (e) => {
        const value = e.target.value;
        setJobTitle(value);
        localStorage.setItem('jobTitle', value);
    };

    const handleLinkedinUrlChange = (e) => {
        const value = e.target.value;
        setLinkedinUrl(value);
        localStorage.setItem('linkedinUrl', value);
    };

    const [isLoading, setIsLoading] = useState(false);

    const handleContinue = () => {
        if (isValid) {
            setIsLoading(true);
            setTimeout(() => {
                navigate('/results');
            }, 3000);
        }
    };

    return (
        <div className="app">
            {/* Navigation - Reused from Home */}
            <nav className="navbar">
                <div className="container nav-content">
                    <div className="logo">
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

            <main className="container section">
                <Link to="/" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', marginBottom: '2rem', display: 'inline-block' }}>
                    ← Back to Home
                </Link>

                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Target Job Title</label>
                        <input
                            type="text"
                            value={jobTitle}
                            onChange={handleJobTitleChange}
                            placeholder="e.g., Senior Product Manager"
                            disabled={isLoading}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '0.375rem',
                                border: '1px solid var(--color-border)',
                                fontSize: '1rem',
                                color: 'var(--color-text-primary)'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>LinkedIn Profile URL</label>
                        <input
                            type="text"
                            value={linkedinUrl}
                            onChange={handleLinkedinUrlChange}
                            placeholder="https://www.linkedin.com/in/username"
                            disabled={isLoading}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '0.375rem',
                                border: '1px solid var(--color-border)',
                                fontSize: '1rem',
                                color: 'var(--color-text-primary)'
                            }}
                        />
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={handleContinue}
                        disabled={!isValid || isLoading}
                        style={{
                            width: '100%',
                            opacity: (isValid && !isLoading) ? 1 : 0.5,
                            cursor: (isValid && !isLoading) ? 'pointer' : 'not-allowed',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        {isLoading ? (
                            <>
                                <div style={{
                                    width: '20px',
                                    height: '20px',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    borderTop: '2px solid white',
                                    borderRadius: '50%',
                                    animation: 'spin 1s linear infinite'
                                }} />
                                <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                            </>
                        ) : 'Analyze My Profile'}
                    </button>
                </div>
            </main>

            {/* Footer - Reused from Home */}
            <footer>
                <div className="container">
                    <p>© 2025 CareerAgent. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}

export default InputPage
