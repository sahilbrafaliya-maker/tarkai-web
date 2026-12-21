export interface JobRole {
  badge: string;
  badgeStyle: string;
  title: string;
  subtitle: string;
  salary: string;
}

export const programJobRoles: Record<string, JobRole[]> = {
  'ai-ml-architect-program': [
    {
      badge: 'MOST POPULAR',
      badgeStyle: 'bg-[#FFF4E6] text-[#D97706]',
      title: 'AI / ML Engineer',
      subtitle: 'Design, train, and deploy production ML & deep learning models.',
      salary: '₹6 – ₹16 LPA',
    },
    {
      badge: 'HIGH DEMAND',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'Generative AI Engineer',
      subtitle: 'Build enterprise RAG pipelines, LLM apps, and fine-tuned models.',
      salary: '₹7 – ₹18 LPA',
    },
    {
      badge: 'AI UPGRADED',
      badgeStyle: 'bg-[#F2EEFE] text-[#7C3AED]',
      title: 'Agentic AI Architect',
      subtitle: 'Orchestrate autonomous multi-agent workflows and tool-use systems.',
      salary: '₹8 – ₹20 LPA',
    },
    {
      badge: 'CORE ROLE',
      badgeStyle: 'bg-[#EAF9F0] text-[#059669]',
      title: 'MLOps Engineer',
      subtitle: 'Scale model serving, Docker containers, CI/CD, and monitoring.',
      salary: '₹6 – ₹15 LPA',
    },
    {
      badge: 'DATA & AI',
      badgeStyle: 'bg-[#F5F5F7] text-[#071518]',
      title: 'NLP / Computer Vision Engineer',
      subtitle: 'Develop domain-specific language, speech, and vision pipelines.',
      salary: '₹5.5 – ₹14 LPA',
    },
    {
      badge: 'PRODUCT AI',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'Applied AI Scientist',
      subtitle: 'Translate research papers into measurable business AI products.',
      salary: '₹8 – ₹22 LPA',
    },
  ],
  'data-science-strategic-analytics': [
    {
      badge: 'MOST POPULAR',
      badgeStyle: 'bg-[#FFF4E6] text-[#D97706]',
      title: 'Data Scientist',
      subtitle: 'Build predictive models and statistical experiments for business growth.',
      salary: '₹5 – ₹14 LPA',
    },
    {
      badge: 'HIGH DEMAND',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'Business Intelligence Analyst',
      subtitle: 'Craft executive Power BI & Tableau dashboards for decision makers.',
      salary: '₹4 – ₹10 LPA',
    },
    {
      badge: 'CORE ROLE',
      badgeStyle: 'bg-[#F2EEFE] text-[#7C3AED]',
      title: 'Data Analyst',
      subtitle: 'Clean, query, and uncover actionable insights from raw datasets.',
      salary: '₹3.5 – ₹9 LPA',
    },
    {
      badge: 'STRATEGY',
      badgeStyle: 'bg-[#EAF9F0] text-[#059669]',
      title: 'Product / Growth Analyst',
      subtitle: 'Analyze user funnels, retention cohorts, and A/B test outcomes.',
      salary: '₹5 – ₹12 LPA',
    },
  ],
  'future-founders-ai-foundation': [
    {
      badge: 'EARLY BUILDER',
      badgeStyle: 'bg-[#FFF4E6] text-[#D97706]',
      title: 'Junior AI Prototyper',
      subtitle: 'Build smart mini-apps, chatbots, and automation projects early.',
      salary: 'Internship / Freelance Ready',
    },
    {
      badge: 'FOUNDATION',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'Student Tech Innovator',
      subtitle: 'Lead school/college hackathons, science fairs, and AI demos.',
      salary: 'Competition & Portfolio Ready',
    },
    {
      badge: 'FUTURE TRACK',
      badgeStyle: 'bg-[#F2EEFE] text-[#7C3AED]',
      title: 'Python & Logic Developer',
      subtitle: 'Strong coding foundation for CS degrees and engineering careers.',
      salary: 'Career Launchpad',
    },
  ],
  'green-intelligence-climate-analytics': [
    {
      badge: 'EMERGING',
      badgeStyle: 'bg-[#EAF9F0] text-[#059669]',
      title: 'ESG & Sustainability Analyst',
      subtitle: 'Track corporate emissions, ESG compliance, and net-zero metrics.',
      salary: '₹5 – ₹12 LPA',
    },
    {
      badge: 'CLIMATE TECH',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'Carbon Data Analyst',
      subtitle: 'Model carbon accounting, Scope 1–3 inventories, and offsets.',
      salary: '₹5.5 – ₹13 LPA',
    },
    {
      badge: 'SPECIALIST',
      badgeStyle: 'bg-[#FFF4E6] text-[#D97706]',
      title: 'Climate Risk Data Specialist',
      subtitle: 'Analyze geospatial and climate datasets for enterprise resilience.',
      salary: '₹6 – ₹14 LPA',
    },
  ],
  'python-foundation': [
    {
      badge: 'ENTRY LEVEL',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'Junior Python Developer',
      subtitle: 'Write clean Python scripts, automation utilities, and backend logic.',
      salary: '₹3 – ₹6.5 LPA',
    },
    {
      badge: 'AUTOMATION',
      badgeStyle: 'bg-[#FFF4E6] text-[#D97706]',
      title: 'Python Automation Intern',
      subtitle: 'Automate repetitive file, web, and spreadsheet workflows.',
      salary: '₹2.5 – ₹5 LPA',
    },
    {
      badge: 'NEXT STEP',
      badgeStyle: 'bg-[#F2EEFE] text-[#7C3AED]',
      title: 'Data & AI Trainee',
      subtitle: 'Ready to advance into Data Science, SQL, and Machine Learning.',
      salary: '₹3.5 – ₹7 LPA',
    },
  ],
  'advanced-python': [
    {
      badge: 'HIGH DEMAND',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'Backend Python Engineer',
      subtitle: 'Build scalable REST APIs, async services, and OOP architectures.',
      salary: '₹5 – ₹12 LPA',
    },
    {
      badge: 'DATA ENGINEERING',
      badgeStyle: 'bg-[#F2EEFE] text-[#7C3AED]',
      title: 'Python Data Engineer',
      subtitle: 'Process high-volume datasets with NumPy, Pandas, and concurrency.',
      salary: '₹5.5 – ₹13 LPA',
    },
    {
      badge: 'AUTOMATION',
      badgeStyle: 'bg-[#EAF9F0] text-[#059669]',
      title: 'Software Automation Engineer',
      subtitle: 'Design production test suites, scrapers, and ETL pipelines.',
      salary: '₹4.5 – ₹10 LPA',
    },
  ],
  'sql-dbms': [
    {
      badge: 'CORE ROLE',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'SQL Data Analyst',
      subtitle: 'Write complex joins, aggregations, and reporting queries.',
      salary: '₹3.5 – ₹7.5 LPA',
    },
    {
      badge: 'DATABASE',
      badgeStyle: 'bg-[#FFF4E6] text-[#D97706]',
      title: 'Junior Database Administrator',
      subtitle: 'Design normalized relational schemas and maintain data integrity.',
      salary: '₹3.5 – ₹8 LPA',
    },
    {
      badge: 'ANALYTICS',
      badgeStyle: 'bg-[#F2EEFE] text-[#7C3AED]',
      title: 'MIS & Reporting Executive',
      subtitle: 'Power business operations with accurate SQL-backed reports.',
      salary: '₹3 – ₹6.5 LPA',
    },
  ],
  'advanced-sql-dbms': [
    {
      badge: 'HIGH DEMAND',
      badgeStyle: 'bg-[#F2EEFE] text-[#7C3AED]',
      title: 'Database Engineer',
      subtitle: 'Optimize indexing, query plans, stored procedures, and triggers.',
      salary: '₹6 – ₹14 LPA',
    },
    {
      badge: 'ENTERPRISE',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'Analytics Engineer',
      subtitle: 'Build CTE-driven data marts and high-performance SQL pipelines.',
      salary: '₹6 – ₹15 LPA',
    },
    {
      badge: 'ARCHITECTURE',
      badgeStyle: 'bg-[#EAF9F0] text-[#059669]',
      title: 'Backend Data Architect',
      subtitle: 'Design hybrid SQL + NoSQL enterprise storage systems.',
      salary: '₹7 – ₹16 LPA',
    },
  ],
  'professional-data-analytics': [
    {
      badge: 'MOST POPULAR',
      badgeStyle: 'bg-[#FFF4E6] text-[#D97706]',
      title: 'Data Analyst',
      subtitle: 'Turn raw business data into KPIs, EDA insights, and clear decisions.',
      salary: '₹4 – ₹9.5 LPA',
    },
    {
      badge: 'BI & VISUALIZATION',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'Business Intelligence Developer',
      subtitle: 'Build interactive executive dashboards in Power BI & Excel.',
      salary: '₹4.5 – ₹10 LPA',
    },
    {
      badge: 'OPERATIONS',
      badgeStyle: 'bg-[#EAF9F0] text-[#059669]',
      title: 'Operations / Revenue Analyst',
      subtitle: 'Track growth metrics, forecasting, and statistical trends.',
      salary: '₹4 – ₹9 LPA',
    },
  ],
  'generative-ai-llms': [
    {
      badge: 'NEW & AI',
      badgeStyle: 'bg-[#FFF4E6] text-[#D97706]',
      title: 'Generative AI Engineer',
      subtitle: 'Build production LLM applications, RAG systems, and chatbots.',
      salary: '₹6 – ₹16 LPA',
    },
    {
      badge: 'AI UPGRADED',
      badgeStyle: 'bg-[#F2EEFE] text-[#7C3AED]',
      title: 'Prompt & Evaluation Engineer',
      subtitle: 'Design structured prompting, guardrails, and LLM eval suites.',
      salary: '₹5 – ₹13 LPA',
    },
    {
      badge: 'RAG & SEARCH',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'LLM Solutions Architect',
      subtitle: 'Integrate vector databases, embeddings, and multimodal models.',
      salary: '₹8 – ₹20 LPA',
    },
  ],
  'ai-agents-automation': [
    {
      badge: 'AI UPGRADED',
      badgeStyle: 'bg-[#FFF4E6] text-[#D97706]',
      title: 'AI Agent Engineer',
      subtitle: 'Build autonomous goal-driven agents using LangGraph & CrewAI.',
      salary: '₹7 – ₹18 LPA',
    },
    {
      badge: 'AUTOMATION',
      badgeStyle: 'bg-[#EBF7F8] text-[#20A6A8]',
      title: 'AI Workflow Automation Architect',
      subtitle: 'Automate enterprise operations with multi-agent tool orchestration.',
      salary: '₹6 – ₹16 LPA',
    },
    {
      badge: 'ENTERPRISE AI',
      badgeStyle: 'bg-[#F2EEFE] text-[#7C3AED]',
      title: 'Agentic Systems Developer',
      subtitle: 'Deploy stateful, self-correcting AI agents into real products.',
      salary: '₹8 – ₹20 LPA',
    },
  ],
};

