export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'core' | 'tool';
  color?: string;
  description: string;
  icon: string; // SimpleIcons slug
}

export const coreSkills: Skill[] = [
  { name: 'Python', level: 90, category: 'core', color: '#1B7A6E', description: 'Advanced programming, data processing, and algorithmic development.', icon: '/python_logo.png' },
  { name: 'SQL', level: 85, category: 'core', color: '#1B7A6E', description: 'Expert querying, database architecture, and performance tuning.', icon: 'postgresql' },
  { name: 'Statistics', level: 80, category: 'core', color: '#F59E0B', description: 'In-depth statistical modeling, hypothesis testing, and probability.', icon: 'wolfram' },
  { name: 'ML', level: 75, category: 'core', color: '#1B7A6E', description: 'Development and deployment of predictive and generative models.', icon: 'scikitlearn' },
  { name: 'Power BI', level: 88, category: 'core', color: '#F59E0B', description: 'End-to-end BI solutions with complex DAX and data modeling.', icon: '/powerbi_logo.png' },
  { name: 'Data Viz', level: 95, category: 'core', color: '#F59E0B', description: 'Narrative-driven visual storytelling and interactive dashboards.', icon: 'd3js' },
  { name: 'Design', level: 90, category: 'core', color: '#1B7A6E', description: 'Professional UI/UX, branding, and creative asset creation.', icon: 'figma' }
];

export interface ToolGroup {
  level: string;
  skills: Skill[];
}

export const toolSkills: ToolGroup[] = [
  {
    level: "Advanced",
    skills: [
      { name: 'Python', level: 95, category: 'tool', description: 'Primary language for DS & Automation', icon: '/python_logo.png' },
      { name: 'SQL', level: 90, category: 'tool', description: 'Complex querying and optimization', icon: 'postgresql' },
      { name: 'Pandas', level: 90, category: 'tool', description: 'Advanced data wrangling', icon: 'pandas' },
      { name: 'NumPy', level: 85, category: 'tool', description: 'Numerical computation', icon: 'numpy' },
      { name: 'Excel', level: 95, category: 'tool', description: 'Data modeling and advanced visualization', icon: '/excel_logo.png' },
      { name: 'Power BI', level: 92, category: 'tool', description: 'Business intelligence and interactive dashboards', icon: '/powerbi_logo.png' },
      { name: 'Prompt Eng', level: 82, category: 'tool', description: 'Expert AI instruction tuning', icon: 'googlegemini' }
    ]
  },
  {
    level: "Intermediate",
    skills: [
      { name: 'Figma', level: 90, category: 'tool', description: 'UI/UX design and prototyping', icon: 'figma' },
      { name: 'Scikit-Learn', level: 85, category: 'tool', description: 'Machine learning and predictive modeling', icon: 'scikitlearn' },
      { name: 'Apache Hadoop', level: 78, category: 'tool', description: 'Distributed storage and processing', icon: 'apachehadoop' },
      { name: 'Matplotlib', level: 80, category: 'tool', description: 'Custom visualization plotting', icon: '/python_logo.png' }
    ]
  },
  {
    level: "Basic",
    skills: [
      { name: 'Java', level: 65, category: 'tool', description: 'Core programming fundamentals', icon: '/java_logo.png' },
      { name: 'FastAPI', level: 70, category: 'tool', description: 'Backend API development', icon: 'fastapi' },
      { name: 'Hugging Face', level: 82, category: 'tool', description: 'Model hosting and NLP pipelines', icon: 'huggingface' },
      { name: 'Streamlit', level: 75, category: 'tool', description: 'Data application deployment', icon: 'streamlit' }
    ]
  }
];

export const learningProgress = [
  { time: '2023', skill: 'Python Basics', growth: 25, description: 'Started programming journey with core Python' },
  { time: '2023 Q4', skill: 'Data Manipulation', growth: 45, description: 'Mastered Pandas, NumPy and SQL' },
  { time: '2024 Mid', skill: 'Visual Analytics', growth: 60, description: 'Advanced Power BI & Matplotlib' },
  { time: '2025 Jan', skill: 'Machine Learning', growth: 78, description: 'Scikit-learn & predictive modeling' },
  { time: '2025 Q4', skill: 'Big Data', growth: 88, description: 'Apache Hadoop architecture & processing' },
  { time: '2026', skill: 'Complex AI Hosting', growth: 98, description: 'Hugging Face & LLM deployment' }
];
