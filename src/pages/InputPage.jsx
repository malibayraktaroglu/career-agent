import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'


import * as pdfjsLib from 'pdfjs-dist';

// PDF Worker Ayarı
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

function InputPage() {
    const navigate = useNavigate();

    const [jobTitle, setJobTitle] = useState(() => localStorage.getItem('jobTitle') || '');
    const [industry, setIndustry] = useState(() => localStorage.getItem('industry') || '');
    const [linkedinUrl, setLinkedinUrl] = useState(() => localStorage.getItem('linkedinUrl') || '');
    const [pdfText, setPdfText] = useState(() => localStorage.getItem('resumeText') || '');
    const [isPdfLoading, setIsPdfLoading] = useState(false);

    // URL artık opsiyonel olabilir veya sadece referans için. Kritik olan PDF verisi.
    const isJobTitleValid = jobTitle.trim().length > 0;
    const isIndustryValid = industry.trim().length > 0;
    const isUrlValid = linkedinUrl.trim().length > 0 ? linkedinUrl.startsWith('https://www.linkedin.com/') : true;

    // "Devam Et" butonu için PDF'in yüklenmiş olması şart mı? Evet diyelim.
    const hasData = pdfText.length > 50;

    const isValid = isJobTitleValid && isIndustryValid && hasData;

    const handleJobTitleChange = (e) => {
        const value = e.target.value;
        setJobTitle(value);
        localStorage.setItem('jobTitle', value);
    };

    const handleIndustryChange = (e) => {
        const value = e.target.value;
        setIndustry(value);
        localStorage.setItem('industry', value);
    };

    const handleLinkedinUrlChange = (e) => {
        const value = e.target.value;
        setLinkedinUrl(value);
        localStorage.setItem('linkedinUrl', value);
    };

    const handlePdfUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsPdfLoading(true);
        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

            let fullText = '';
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                const pageText = textContent.items.map(item => item.str).join(' ');
                fullText += pageText + ' ';
            }

            console.log("PDF Content extracted:", fullText.substring(0, 200) + "...");
            setPdfText(fullText);
            localStorage.setItem('resumeText', fullText);
            alert('PDF başarıyla yüklendi ve okundu! ✅');


        } catch (error) {
            console.error("PDF okuma hatası:", error);
            // Hata mesajını detaylandırıyoruz ki sorunu görebilelim
            alert(`PDF yüklenirken bir hata oluştu: ${error.message}\n(Detay için console'a bakınız)`);
        } finally {
            setIsPdfLoading(false);
        }
    };

    // Predefined lists for dropdowns
    const jobRoles = [
        "Software Engineer",
        "Product Manager",
        "Product Designer",
        "Sales Executive",
        "Marketing Specialist",
        "Data Scientist",
        "HR Specialist",
        "Account Manager",
        "Business Analyst",
        "Other"
    ];

    const industries = [
        "Technology / SaaS",
        "Fintech",
        "Healthcare",
        "E-commerce",
        "Education",
        "Consulting",
        "Manufacturing",
        "Media & Entertainment",
        "Real Estate",
        "Other"
    ];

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

            <main className="container section">
                <Link to="/" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', marginBottom: '2rem', display: 'inline-block' }}>
                    ← Back to Home
                </Link>

                <div style={{ maxWidth: '600px', margin: '0 auto' }}>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Target Job Title</label>
                        <select
                            value={jobTitle}
                            onChange={handleJobTitleChange}
                            disabled={isLoading}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '0.375rem',
                                border: '1px solid var(--color-border)',
                                fontSize: '1rem',
                                color: 'var(--color-text-primary)',
                                backgroundColor: 'var(--color-bg-primary)',
                                appearance: 'none',
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'right 0.75rem center',
                                backgroundSize: '1rem'
                            }}
                        >
                            <option value="" disabled>Select your target role</option>
                            {jobRoles.map((role) => (
                                <option key={role} value={role}>{role}</option>
                            ))}
                        </select>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Target Industry</label>
                        <select
                            value={industry}
                            onChange={handleIndustryChange}
                            disabled={isLoading}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '0.375rem',
                                border: '1px solid var(--color-border)',
                                fontSize: '1rem',
                                color: 'var(--color-text-primary)',
                                backgroundColor: 'var(--color-bg-primary)',
                                appearance: 'none',
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'right 0.75rem center',
                                backgroundSize: '1rem'
                            }}
                        >
                            <option value="" disabled>Select your industry</option>
                            {industries.map((ind) => (
                                <option key={ind} value={ind}>{ind}</option>
                            ))}
                        </select>
                    </div>


                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                            Upload LinkedIn PDF
                        </label>

                        {/* How-to Guide */}
                        <div style={{
                            backgroundColor: '#f8fafc',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.9rem',
                            color: '#475569',
                            marginBottom: '1rem',
                            border: '1px solid #e2e8f0'
                        }}>
                            <strong>How to get your PDF:</strong>
                            <ol style={{ margin: '0.5rem 0 0 1.2rem', padding: 0 }}>
                                <li>Go to your LinkedIn Profile page.</li>
                                <li>Click the <strong>More</strong> button (near your profile picture).</li>
                                <li>Select <strong>Save to PDF</strong>.</li>
                                <li>Upload the downloaded file below.</li>
                            </ol>
                        </div>

                        <div style={{
                            border: '2px dashed var(--color-border)',
                            borderRadius: '0.5rem',
                            padding: '2rem',
                            textAlign: 'center',
                            backgroundColor: 'var(--color-bg-secondary)',
                            cursor: 'pointer'
                        }}>
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handlePdfUpload}
                                style={{ display: 'none' }}
                                id="pdf-upload"
                                disabled={isPdfLoading}
                            />
                            <label htmlFor="pdf-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ fontSize: '2rem' }}>📄</span>
                                <span style={{ fontWeight: '500', color: 'var(--color-primary)' }}>
                                    {isPdfLoading ? 'Processing PDF...' : (pdfText ? 'PDF Uploaded! (Click to change)' : 'Click to Upload PDF')}
                                </span>
                                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                                    We analyze your experience locally. No data leaves your browser until you save.
                                </span>

                            </label>
                        </div>

                        {/* PDF PREVIEW SECTION */}
                        {pdfText && (
                            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '0.5rem', border: '1px solid #bbf7d0' }}>
                                <h4 style={{ color: '#166534', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span>🔍</span> Analysis Preview
                                </h4>
                                <div style={{ fontSize: '0.9rem', color: '#15803d' }}>
                                    <p><strong>Total Characters:</strong> {pdfText.length}</p>
                                    <p><strong>Detected Email:</strong> {pdfText.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/)?.[0] || 'Not found'}</p>

                                    <details style={{ marginTop: '0.5rem', cursor: 'pointer' }}>
                                        <summary style={{ fontWeight: '500' }}>View Raw Extracted Text</summary>
                                        <pre style={{
                                            marginTop: '0.5rem',
                                            whiteSpace: 'pre-wrap',
                                            fontSize: '0.75rem',
                                            maxHeight: '200px',
                                            overflowY: 'auto',
                                            background: 'white',
                                            padding: '0.5rem',
                                            borderRadius: '0.25rem',
                                            border: '1px solid #bbf7d0',
                                            color: '#333'
                                        }}>
                                            {pdfText}
                                        </pre>
                                    </details>
                                </div>
                            </div>
                        )}
                    </div>

                    <div style={{ marginBottom: '2rem', opacity: 0.7 }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>LinkedIn Profile URL (Optional)</label>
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
                                Processing...
                            </>
                        ) : 'Analyze My Profile'}
                    </button>

                    {!isValid && !isLoading && (
                        <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '1rem', textAlign: 'center', fontWeight: '500' }}>
                            {!isJobTitleValid ? '⚠️ Please enter your target job title.' :
                                !isIndustryValid ? '⚠️ Please select your target industry.' :
                                    !hasData ? '⚠️ Please upload your LinkedIn Profile PDF to continue.' : ''}
                        </p>
                    )}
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
