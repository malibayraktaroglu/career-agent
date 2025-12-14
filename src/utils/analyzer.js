// Mock Analysis Logic
// In a real app, this would send data to a backend AI service.

export const analyzeProfile = (jobTitle, linkedinUrl) => {
    // Deterministic "random" score based on input length to make it feel responsive but consistent
    const seed = (jobTitle.length + linkedinUrl.length) % 10;

    const baseScore = 60 + (seed * 3); // Score between 60 and 90

    return {
        overallScore: baseScore,
        jobTitle: jobTitle,
        sections: [
            {
                id: 'headline',
                title: 'Headline Strength',
                score: baseScore + 5,
                status: 'Good',
                description: 'Your headline is the first thing recruiters see.',
                feedback: {
                    positive: ['Contains relevant keywords for ' + jobTitle],
                    negative: ['Could be more outcome-focused', 'Missing "Open to Work" signal context (if applicable)']
                }
            },
            {
                id: 'about',
                title: 'About / Summary',
                score: baseScore - 10,
                status: 'Needs Impr.',
                description: 'The narrative of your career journey.',
                feedback: {
                    positive: ['Good length'],
                    negative: ['Lacks quantifiable achievements', 'Does not clearly state your unique value proposition']
                }
            },
            {
                id: 'experience',
                title: 'Experience Section',
                score: baseScore + 2,
                status: 'Good',
                description: 'Your work history and impact.',
                feedback: {
                    positive: ['Clear career progression'],
                    negative: ['Some bullet points are task-based, not result-based', 'Missing metrics (e.g., "Increased sales by X%")']
                }
            },
            {
                id: 'skills',
                title: 'Skills & Keywords',
                score: baseScore - 5,
                status: 'Fair',
                description: 'ATS optimization and searchability.',
                feedback: {
                    positive: ['Matches generic industry terms'],
                    negative: ['Missing specific technical tools often required for ' + jobTitle, 'Keyword density is low in recent roles']
                }
            }
        ]
    };
};
