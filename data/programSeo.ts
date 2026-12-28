export interface RelatedGuide {
    slug: string;
    title: string;
}

export interface ProgramFaq {
    question: string;
    answer: string;
}

const ISO_DURATION_MAP: Record<string, string> = {
    '9 Months': 'P9M',
    '3 Months': 'P3M',
    '2.5 Months': 'P2M15D',
    '2 Months': 'P2M',
    '1.5 Months': 'P1M15D',
    '2–3 Months': 'P3M',
};

export function getIsoDuration(duration: string): string {
    return ISO_DURATION_MAP[duration] || 'P3M';
}

const PROGRAM_KEYWORDS: Record<string, string[]> = {
    "ai-ml-architect-program": ["AI ML course in Surat", "machine learning course in Surat", "AI engineer course", "deep learning course", "MLOps course"],
    "data-science-strategic-analytics": ["data science course in Surat", "data science classes in Surat", "data scientist course", "business analytics course"],
    "future-founders-ai-foundation": ["AI course for students in Surat", "AI course for teens", "coding and AI classes", "AI course after 10th"],
    "green-intelligence-climate-analytics": ["climate analytics course", "ESG course", "carbon market course", "sustainability analytics"],
    "python-foundation": ["Python classes in Surat", "Python course in Surat", "Python for beginners"],
    "advanced-python": ["advanced Python course in Surat", "Python programming classes", "Python for AI"],
    "sql-dbms": ["SQL course in Surat", "DBMS classes in Surat", "SQL for beginners"],
    "advanced-sql-dbms": ["advanced SQL course", "database course in Surat", "SQL query optimization"],
    "professional-data-analytics": ["data analytics course in Surat", "data analyst course", "Power BI course in Surat", "Excel and SQL for data analysis"],
    "generative-ai-llms": ["generative AI course in Surat", "LLM course", "prompt engineering course", "RAG course"],
    "ai-agents-automation": ["agentic AI course", "AI agents course in Surat", "AI automation course"],
};

export function getProgramSeoMeta(slug: string, title: string, duration: string, description: string) {
    const curatedTitles: Record<string, string> = {
        'ai-ml-architect-program': 'AI / ML Architect Course in Surat (9 Months) | TARK AI',
        'data-science-strategic-analytics': 'Data Science Course in Surat (9 Months) | TARK AI',
        'future-founders-ai-foundation': 'Future Founders AI Course for Teens, Surat | TARK AI',
        'green-intelligence-climate-analytics': 'Climate Analytics & ESG Course in Surat | TARK AI',
        'python-foundation': 'Python Course in Surat (1.5 Months) | TARK AI',
        'advanced-python': 'Advanced Python Course in Surat (3 Months) | TARK AI',
        'sql-dbms': 'SQL & DBMS Course in Surat (1.5 Months) | TARK AI',
        'advanced-sql-dbms': 'Advanced SQL & DBMS Course in Surat | TARK AI',
        'professional-data-analytics': 'Data Analytics Course in Surat (2 Months) | TARK AI',
        'generative-ai-llms': 'Generative AI & LLM Course in Surat | TARK AI',
        'ai-agents-automation': 'AI Agents & Automation Course in Surat | TARK AI',
    };

    const seoTitle = curatedTitles[slug] || `${title} Course in Surat | TARK AI`;
    const base = (description || `${title} training in Surat, Gujarat.`).trim();
    const withSuffix = base.toLowerCase().includes('surat')
        ? base
        : `${base} Learn in Surat with TARK AI EdTech (${duration}).`;
    const seoDescription =
        withSuffix.length > 160
            ? `${withSuffix.slice(0, 157).replace(/\s+\S*$/, '')}...`
            : withSuffix;

    const seoKeywords = [...(PROGRAM_KEYWORDS[slug] || [`${title} course in Surat`]), 'TARK AI'];

    return { seoTitle, seoDescription, seoKeywords };
}

export const RELATED_PROGRAMS: Record<string, string[]> = {
    'ai-ml-architect-program': ['generative-ai-llms', 'ai-agents-automation'],
    'data-science-strategic-analytics': ['professional-data-analytics', 'green-intelligence-climate-analytics'],
    'future-founders-ai-foundation': ['python-foundation', 'ai-ml-architect-program'],
    'green-intelligence-climate-analytics': ['data-science-strategic-analytics', 'professional-data-analytics'],
    'python-foundation': ['advanced-python', 'ai-ml-architect-program'],
    'advanced-python': ['ai-ml-architect-program', 'data-science-strategic-analytics'],
    'sql-dbms': ['advanced-sql-dbms', 'professional-data-analytics'],
    'advanced-sql-dbms': ['data-science-strategic-analytics', 'professional-data-analytics'],
    'professional-data-analytics': ['sql-dbms', 'green-intelligence-climate-analytics'],
    'generative-ai-llms': ['ai-agents-automation', 'ai-ml-architect-program'],
    'ai-agents-automation': ['generative-ai-llms', 'ai-ml-architect-program'],
};

const BLOG_GUIDES = {
    roadmap: { slug: 'ai-ml-roadmap-2027-for-beginners', title: 'AI/ML Roadmap 2027: Step-by-Step Guide for Beginners' },
    gptBert: { slug: 'gpt-vs-bert-differences-explained', title: 'GPT vs BERT: The Real Difference and Which to Learn First' },
    agents: { slug: 'what-are-ai-agents-and-how-they-work', title: 'AI Agents Explained: How They Plan, Use Tools and Act' },
    transformers: { slug: 'what-are-transformers-in-ai-explained', title: 'Transformers in AI Explained: The Idea Behind ChatGPT and BERT' },
    neural: { slug: 'what-is-a-neural-network-for-beginners', title: 'Neural Networks Explained: How Machines Learn from Examples' },
    cicd: { slug: 'what-is-ci-cd-pipeline-for-beginners', title: 'CI/CD Pipeline Explained: From Code Commit to Production' },
    imgClass: { slug: 'what-is-image-classification-in-ai', title: 'Image Classification: How Computers Learn to Recognise Pictures' },
    encoder: { slug: 'what-is-encoder-in-ai-how-it-works', title: 'What Is an Encoder in AI? How the Transformer Encoder Works' },
    decoder: { slug: 'what-is-decoder-in-ai-how-it-works', title: 'Decoder in AI: How Models Write Text One Token at a Time' },
    history3: { slug: 'history-of-ai-part-3-transformers-chatgpt-generative-ai', title: 'History of AI, Part 3: Transformers, ChatGPT & Generative AI' },
};

export const RELATED_BLOG_GUIDES: Record<string, RelatedGuide[]> = {
    'ai-ml-architect-program': [BLOG_GUIDES.roadmap, BLOG_GUIDES.cicd],
    'data-science-strategic-analytics': [BLOG_GUIDES.roadmap, BLOG_GUIDES.neural],
    'future-founders-ai-foundation': [BLOG_GUIDES.roadmap, BLOG_GUIDES.history3],
    'green-intelligence-climate-analytics': [BLOG_GUIDES.roadmap, BLOG_GUIDES.neural],
    'python-foundation': [BLOG_GUIDES.roadmap, BLOG_GUIDES.neural],
    'advanced-python': [BLOG_GUIDES.roadmap, BLOG_GUIDES.cicd],
    'sql-dbms': [BLOG_GUIDES.roadmap, BLOG_GUIDES.cicd],
    'advanced-sql-dbms': [BLOG_GUIDES.roadmap, BLOG_GUIDES.cicd],
    'professional-data-analytics': [BLOG_GUIDES.roadmap, BLOG_GUIDES.imgClass],
    'generative-ai-llms': [BLOG_GUIDES.gptBert, BLOG_GUIDES.transformers],
    'ai-agents-automation': [BLOG_GUIDES.agents, BLOG_GUIDES.decoder],
};

export function getProgramFaqs(title: string, duration: string, moduleCount: number, isCareerTrack: boolean): ProgramFaq[] {
    return [
        {
            question: `How long is the ${title} at TARK AI Surat?`,
            answer: `The ${title} runs for ${duration} across ${moduleCount} structured, hands-on modules combining concept intuition, coding exercises, and practical projects.`,
        },
        {
            question: `Can I attend a free demo before enrolling in ${title}?`,
            answer: 'Yes. You can book a free 3-day demo class at our Surat campus (Kyros Business Center, Sarthana Jakat Naka) via WhatsApp, phone (+91 97123 58689), or the inquiry button on this page.',
        },
        {
            question: `What mentorship and career support are included?`,
            answer: isCareerTrack
                ? 'Sessions are mentored by IIIT Lucknow M.Sc. alumni in small batches and include a 1-Month Placement Ready Program covering ATS resumes, LinkedIn optimization, GitHub portfolio reviews, and mock interviews. TARK AI does not guarantee jobs or specific salaries.'
                : 'Sessions are mentored by IIIT Lucknow M.Sc. alumni in small batches with live doubt solving and project feedback. Contact our team for progression options into the 9-month career tracks.',
        },
        {
            question: `How do I check batch schedules and fees for ${title}?`,
            answer: 'Fee schedules, batch timings, and installment details are shared directly by the admissions desk during your free counseling or demo session. Call or WhatsApp +91 97123 58689 during office hours (Mon–Sat, 10:00 AM–6:00 PM IST).',
        },
    ];
}

export function getBlogRelatedPrograms(slug: string): { slug: string; title: string; label: string }[] {
    if (slug.includes('agent')) {
        return [
            { slug: 'ai-agents-automation', title: 'AI Agents & Automation', label: '2–3 Months' },
            { slug: 'generative-ai-llms', title: 'Generative AI & LLMs', label: '2–3 Months' },
        ];
    }
    if (slug.includes('gpt') || slug.includes('transformer') || slug.includes('encoder') || slug.includes('decoder') || slug.includes('history-of-ai-part-3')) {
        return [
            { slug: 'generative-ai-llms', title: 'Generative AI & LLMs', label: '2–3 Months' },
            { slug: 'ai-ml-architect-program', title: 'AI / ML Architect Program', label: '9 Months' },
        ];
    }
    if (slug.includes('roadmap')) {
        return [
            { slug: 'ai-ml-architect-program', title: 'AI / ML Architect Program', label: '9 Months' },
            { slug: 'python-foundation', title: 'Python Foundation', label: '1.5 Months' },
        ];
    }
    if (slug.includes('ci-cd')) {
        return [
            { slug: 'ai-ml-architect-program', title: 'AI / ML Architect Program', label: '9 Months' },
            { slug: 'advanced-python', title: 'Advanced Python', label: '3 Months' },
        ];
    }
    if (slug.includes('neural') || slug.includes('image-classification')) {
        return [
            { slug: 'ai-ml-architect-program', title: 'AI / ML Architect Program', label: '9 Months' },
            { slug: 'data-science-strategic-analytics', title: 'Data Science & Strategic Analytics', label: '9 Months' },
        ];
    }
    return [
        { slug: 'ai-ml-architect-program', title: 'AI / ML Architect Program', label: '9 Months' },
        { slug: 'data-science-strategic-analytics', title: 'Data Science & Strategic Analytics', label: '9 Months' },
    ];
}
