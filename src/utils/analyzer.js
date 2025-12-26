
// Simulated AI logic for mocking localized results
// In a real app, this would send data to a backend AI service.

const ROLE_PRESETS = {
    'engineer': {
        title: 'Experience',
        keywords: ['React', 'Node.js', 'System Design', 'CI/CD', 'Cloud Architecture'],
        headline_fix: 'Senior Software Engineer | Full Stack | Cloud Native | High Performance Systems',
        summary_fix: 'Engineer with 6+ years building scalable distributed systems. Led migration to microservices architecture reducing latency by 40%.',
        experience_fix: '• Re-architected legacy monolith into microservices, improving deployment frequency by 4x. \n• Optimized data pipelines reducing processing costs by 30% on AWS.'
    },
    'manager': {
        title: 'Experience',
        keywords: ['Product Strategy', 'Roadmap', 'Stakeholder Management', 'Agile', 'Data Analysis'],
        headline_fix: 'Senior Product Manager | Fintech | Strategy & Growth | Data-Driven',
        summary_fix: 'Product leader dealing with cross-functional teams to launch 0-1 products. Increased user retention by 25% through data-driven feature prioritization.',
        experience_fix: '• Led a cross-functional team of 10 to launch a new mobile payment feature, acquiring 50k users in first month. \n• Defined product roadmap aligned with company OKRs, resulting in 20% YoY revenue growth.'
    },
    'designer': {
        title: 'Experience',
        keywords: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'UI/UX'],
        headline_fix: 'Senior Product Designer | UX/UI | Design Systems | User-Centric',
        summary_fix: 'Product Designer combining aesthetic excellence with user research. Built design systems used by 20+ applications.',
        experience_fix: '• Created and maintained a comprehensive design system in Figma, increasing dev-design handoff speed by 50%. \n• Conducted user research studies that pivoted product direction, saving 3 months of dev time.'
    },
    'sales': {
        title: 'Experience',
        keywords: ['Prospecting', 'Closing', 'SaaS', 'CRM', 'Account Management'],
        headline_fix: 'Enterprise Account Executive | SaaS Sales | Strategic Partnerships',
        summary_fix: 'Top-performing Sales Executive with track record of exceeding quotas by 150%. Specialist in complex enterprise sales cycles.',
        experience_fix: '• Closed $1.2M in ARR within first year, securing 3 Fortune 500 clients. \n• Developed new outbound strategy that increased lead conversion rate by 35%.'
    },
    'default': {
        title: 'Experience',
        keywords: ['Project Management', 'Communication', 'Leadership', 'Strategic Planning'],
        headline_fix: 'Specific Role | Core Skill 1, Core Skill 2 | Value Proposition',
        summary_fix: 'Professional with strong background in [Industry]. Proven track record of reliability and strategic problem solving.',
        experience_fix: '• Achieved [Metric]% growth in [Area] by implementing [Strategy]. \n• Led a team of [Number] to deliver [Project] on time and under budget.'
    }
};


// Helper to extract keywords from text
const extractKeywords = (text, keywords) => {
    if (!text) return { count: 0, matched: [] };
    const lowerText = text.toLowerCase();
    const matched = keywords.filter(k => lowerText.includes(k.toLowerCase()));
    return { count: matched.length, matched };
};

// New: Detect metrics (%, $, numbers like 50k, 1M, etc.)
const detectMetrics = (text) => {
    if (!text) return 0;
    const metricRegex = /(\d+%\d*)|(\$\d+)|(\d+\s*k)|(\d+\s*m)|(\d+\s*billion)|(increased|reduced|achieved|saved|earned|generated)\s+\w*\s*\d+/gi;
    const matches = text.match(metricRegex);
    return matches ? matches.length : 0;
};

// New: Detect weak phrases
const detectWeakPhrases = (text) => {
    if (!text) return 0;
    const weakRegex = /(responsible for|helped to|assisted in|passion to|familiar with|worked on)/gi;
    const matches = text.match(weakRegex);
    return matches ? matches.length : 0;
};

// Helper function to parse PDF text (Rules for LinkedIn "Save to PDF" format)
const parsePDF = (text) => {
    if (!text) return null;

    const emailMatch = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
    const email = emailMatch ? emailMatch[0] : null;

    // Headline Detection
    let headline = "Detected Headline";
    const summaryIndex = text.indexOf("Summary");
    const experienceIndex = text.indexOf("Experience");
    let cutoff = Math.min(summaryIndex > -1 ? summaryIndex : 99999, experienceIndex > -1 ? experienceIndex : 99999);

    if (cutoff < 99999 && cutoff > 0) {
        const headerChunk = text.substring(0, cutoff);
        headline = headerChunk.replace(email || '', '').replace("Contact", "").trim();
        if (headline.length > 150) headline = headline.substring(0, 150) + "...";
    }

    // Split major sections
    const summaryText = summaryIndex > -1 ? text.substring(summaryIndex, experienceIndex > -1 ? experienceIndex : text.length) : "";
    const experienceText = experienceIndex > -1 ? text.substring(experienceIndex) : "";

    return { email, headline, summaryText, experienceText, rawText: text };
};

export const analyzeProfile = (jobTitleInput, linkedinUrl, pdfText = null) => {
    const inputLower = (jobTitleInput || '').toLowerCase();
    let presetKey = 'default';
    if (inputLower.includes('engineer') || inputLower.includes('developer') || inputLower.includes('coder')) presetKey = 'engineer';
    else if (inputLower.includes('manager') || inputLower.includes('director') || inputLower.includes('head')) presetKey = 'manager';
    else if (inputLower.includes('designer') || inputLower.includes('creative') || inputLower.includes('art')) presetKey = 'designer';
    else if (inputLower.includes('sales') || inputLower.includes('account') || inputLower.includes('executive')) presetKey = 'sales';

    const preset = ROLE_PRESETS[presetKey];
    const pdfData = parsePDF(pdfText);

    // Deep Analysis & Granular Scoring
    let scores = {
        headline: 60,
        summary: 50,
        experience: 55
    };

    if (pdfData && pdfData.rawText) {
        // 1. Headline Score: Keyword match + Length
        const headlineKW = extractKeywords(pdfData.headline, preset.keywords);
        scores.headline = 50 + (headlineKW.count * 10);
        if (pdfData.headline.includes('|')) scores.headline += 10; // Reward professional formatting

        // 2. Summary Score: Keywords + "Passion" check
        const summaryKW = extractKeywords(pdfData.summaryText, preset.keywords);
        scores.summary = 40 + (summaryKW.count * 12);
        if (pdfData.summaryText.length > 200) scores.summary += 10;
        if (detectWeakPhrases(pdfData.summaryText) > 0) scores.summary -= 15;

        // 3. Experience Score: Metrics are KING
        const experienceKW = extractKeywords(pdfData.experienceText, preset.keywords);
        const metricCount = detectMetrics(pdfData.experienceText);
        scores.experience = 45 + (experienceKW.count * 8) + (metricCount * 12);

        // Penalize weak verbs
        const weakCount = detectWeakPhrases(pdfData.experienceText);
        scores.experience -= (weakCount * 5);

        // Safeguards
        Object.keys(scores).forEach(k => {
            scores[k] = Math.max(20, Math.min(98, scores[k]));
        });
    }

    const overallScore = Math.round((scores.headline * 0.25) + (scores.summary * 0.25) + (scores.experience * 0.5));

    return {
        overallScore,
        jobTitleDetected: pdfData?.headline || jobTitleInput || "Detected Role",
        presetUsed: preset,
        scores,
        metadata: {
            metricsFound: detectMetrics(pdfText),
            weakPhrasesFound: detectWeakPhrases(pdfText)
        }
    };
};
