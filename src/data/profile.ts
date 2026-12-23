export const profile = {
  name: 'Cesar Castro',
  role: 'Senior Data Scientist',
  location: 'Chandler, Arizona',
  email: 'cesargcm@gmail.com',
  linkedin: 'https://www.linkedin.com/in/c%C3%A9sar-castro-5aa74189',
  github: 'https://github.com/cesargcm01',
};

export const expertise = [
  {
    title: 'Machine learning and modeling',
    description: 'Regression, classification and physics-based models for process development, equipment and quality.',
    tools: 'Python, Pandas, Polars, neural networks',
  },
  {
    title: 'AI agents and knowledge bases',
    description: 'Agent workflows and retrieval systems using vector search and knowledge graphs.',
    tools: 'LangGraph, CrewAI, LangChain, pgvector, Chroma, Apache AGE',
  },
  {
    title: 'Data pipelines and dashboards',
    description: 'Pipelines for equipment data, and dashboards for engineering teams.',
    tools: 'SQL, PostgreSQL, Docker, Kubernetes, Streamlit, Power BI',
  },
  {
    title: 'Yield and defect analytics',
    description: 'Yield and quality analysis, automated defect detection, and process indicators.',
    tools: 'Python, SQL, JMP/JSL, SAS',
  },
  {
    title: 'Team and project management',
    description: 'Engineering team management, cross-functional projects and technology transfer.',
    tools: 'Project planning, coaching, training',
  },
];

export interface Job {
  id: string;
  title: string;
  company: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or null for the current job */
  end: string | null;
  /** One line for the home page */
  summary: string;
  highlights: string[];
}

export const jobs: Job[] = [
  {
    id: 'senior-data-scientist',
    title: 'Senior Data Scientist',
    company: 'Intel Corporation',
    start: '2025-12',
    end: null,
    summary: 'Defect detection algorithms, AI agent workflows and equipment data pipelines.',
    highlights: [
      'Technical lead for automated defect detection and semiconductor process optimization, using Python and SQL.',
      'Develop AI agent workflows with LangGraph and CrewAI, and explore knowledge base architectures with Chroma and Apache AGE.',
      'Build analytics pipelines for equipment data, used in engineering decisions.',
      'Build and deploy interactive applications, including Streamlit dashboards, to monitor forecasting metrics.',
      'Lead cross-functional projects, from business need to roadmap and delivery.',
    ],
  },
  {
    id: 'ai-data-analytics-manager',
    title: 'Engineering Manager, AI and Data Analytics',
    company: 'Intel Corporation',
    start: '2022-12',
    end: '2025-12',
    summary: 'Regression, classification and generative AI for process, yield and quality, from data ingestion to deployment.',
    highlights: [
      'Managed analytics projects across multiple stakeholders, from data ingestion to model deployment.',
      'Applied regression, classification and generative AI to process and equipment development, yield and quality.',
      'Built and maintained Python and SQL pipelines for process engineering teams.',
      'Developed dashboards in Power BI, SAS and other tools to show KPIs and defect trends.',
      'Coached and trained the team, with a focus on development and work-life balance.',
    ],
  },
  {
    id: 'process-metrology-manager',
    title: 'Engineering Manager, Process and Metrology',
    company: 'Intel Corporation',
    start: '2020-08',
    end: '2022-12',
    summary: 'KPI tracking for process development, defect screening and automation of manufacturing systems.',
    highlights: [
      'Led the Ball Attach process development team: process definition, material selection and KPI tracking.',
      'Managed the metrology team for defect screening and automation of manufacturing systems.',
    ],
  },
  {
    id: 'packaging-development-engineer',
    title: 'Packaging Development Engineer',
    company: 'Intel Corporation',
    start: '2014-10',
    end: '2020-08',
    summary: 'Bonding processes defined with data and physics models, plus analysis tools and performance dashboards.',
    highlights: [
      'Developed thermal compression bonding processes using data and physics models.',
      'Selected materials and managed quality and yield through data analysis.',
      'Implemented data analysis tools and dashboards for performance tracking.',
    ],
  },
  {
    id: 'technology-transfer-manager',
    title: 'Technology Transfer Manager',
    company: 'Intel Corporation',
    start: '2012-11',
    end: '2014-10',
    summary: 'Schedules, resources and teams coordinated to bring new technology into high-volume manufacturing.',
    highlights: [
      'Managed schedules, resources and cross-team coordination to move technology into high-volume manufacturing.',
    ],
  },
  {
    id: 'yield-engineer',
    title: 'Yield Engineer',
    company: 'Intel Corporation',
    start: '2005-10',
    end: '2012-11',
    summary: 'Yield and KPI monitoring, improvement plans and dashboards for issue tracking.',
    highlights: [
      'Monitored yield and KPIs, led improvement plans and created dashboards for issue tracking.',
    ],
  },
  {
    id: 'product-engineer',
    title: 'Product Engineer',
    company: 'TriQuint Semiconductor',
    start: '2001-02',
    end: '2005-07',
    summary: 'Yield and quality indicators monitored as product owner, leading the yield technician team.',
    highlights: [
      'Product owner responsible for key product indicators such as yield and quality.',
      'Managed the yield technician team.',
    ],
  },
];

export const education = [
  {
    degree: 'Master of Data Science',
    school: 'University of Arizona',
    dates: 'December 2026',
    note: 'Machine learning, data mining, data visualization, database management, neural networks, NLP and cloud databases (Databricks, Snowflake).',
  },
  {
    degree: 'Licentiate, Electronic Engineering',
    school: 'Costa Rica Institute of Technology',
    dates: '2003 – 2005',
  },
  {
    degree: 'Bachelor of Science, Electronic Engineering',
    school: 'Costa Rica Institute of Technology',
    dates: '1996 – 2001',
  },
];

export const certifications = [
  { name: 'Google Data Analytics', issuer: 'Professional Certificate, Coursera' },
  { name: 'Python 3 Programming', issuer: 'Specialization, University of Michigan' },
];

export const skills = [
  {
    area: 'AI and NLP',
    items: 'Retrieval-augmented generation, agentic workflows, LangChain, OpenAI embeddings, GLiNER, Pydantic',
  },
  {
    area: 'Databases',
    items: 'PostgreSQL, pgvector, HNSW indexing, knowledge graphs, MongoDB, SQL',
  },
  {
    area: 'Analysis and visualization',
    items: 'Python, Polars, Pandas, Streamlit, Power BI, JMP/JSL',
  },
  {
    area: 'Deployment',
    items: 'Docker, Kubernetes, GitHub, Elastic, Azure Functions, Azure containers',
  },
  {
    area: 'Semiconductor',
    items: 'Advanced packaging, thermal compression bonding, ball attach, assembly and test, yield, metrology, process development',
  },
  {
    area: 'Languages',
    items: 'Spanish (native or bilingual), English (full professional)',
  },
];

const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatRange(job: Job): string {
  const format = (value: string) => monthYear.format(new Date(`${value}-01T00:00:00Z`));
  return `${format(job.start)} – ${job.end ? format(job.end) : 'Present'}`;
}
