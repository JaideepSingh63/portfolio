export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'core' | 'tool';
  description: string;
}

export const coreSkills: Skill[] = [
  { name: 'Python', level: 90, category: 'core', description: 'Advanced data manipulation, scripting, and model building.' },
  { name: 'SQL', level: 85, category: 'core', description: 'Complex querying, optimization, and database design.' },
  { name: 'Statistics', level: 80, category: 'core', description: 'Hypothesis testing, probability, and inferential stats.' },
  { name: 'Machine Learning', level: 75, category: 'core', description: 'Supervised/Unsupervised learning, predictive modeling.' },
  { name: 'Power BI', level: 88, category: 'core', description: 'Interactive dashboard creation and DAX.' },
  { name: 'Data Visualization', level: 95, category: 'core', description: 'Storytelling through intuitive charts and graphs.' },
  { name: 'Graphic Design', level: 90, category: 'core', description: 'UI/UX design, branding, and creative visuals.' }
];

export const toolSkills: Skill[] = [
  { name: 'Python', level: 95, category: 'tool', description: 'Primary language' },
  { name: 'Pandas', level: 90, category: 'tool', description: 'Data wrangling' },
  { name: 'NumPy', level: 85, category: 'tool', description: 'Numerical computation' },
  { name: 'Matplotlib', level: 80, category: 'tool', description: 'Static visualizations' },
  { name: 'Seaborn', level: 85, category: 'tool', description: 'Statistical graphics' },
  { name: 'SQL', level: 88, category: 'tool', description: 'Database querying' },
  { name: 'Power BI', level: 92, category: 'tool', description: 'Business intelligence' },
  { name: 'Excel', level: 95, category: 'tool', description: 'Advanced formulas & macros' }
];
