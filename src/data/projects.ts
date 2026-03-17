export interface Project {
  id: string;
  title: string;
  description: string;
  tools: string[];
  datasetSize: string;
  insights: string[];
  githubUrl?: string;
  liveUrl?: string;
  linkedinUrl?: string;
  imageUrl?: string;
  category: 'ML' | 'Data Analysis' | 'Data Engineering' | 'BI' | 'LLM';
}

export const projects: Project[] = [
  {
    id: 'car-crash-analysis',
    title: 'Car Crash Data Analysis',
    description: 'Comprehensive analysis of historical car crash data to identify high-risk zones, key contributing factors (weather, speeding, DUI), and temporal patterns.',
    tools: ['Excel', 'Python', 'Matplotlib', 'Seaborn'],
    datasetSize: '1.5 lakh Rows',
    category: 'Data Analysis',
    insights: [
      'Identified a 35% increase in accidents during first snowfall.',
      'Mapped top 10 most dangerous intersections.',
      'Correlated speeding with fatal outcomes.'
    ],
    imageUrl: '/projects/car-crash.png',
    linkedinUrl: 'https://www.linkedin.com/posts/jaideep-singh-s7_excel-datavisualisation-contentcreation-activity-7316907476795150338-f7n0?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdisNkBAjBjHGe0QKDiRd8b5StoOhv8tvA'
  },
  {
    id: 'customer-segmentation',
    title: 'PhonePe_PowerBI_Dashboard',
    description: 'A comprehensive Power BI dashboard analyzing PhonePe transaction data from 2018 to 2023. The project covers transaction trends, user demographics, payment modes, and regional performance across India.',
    tools: ['Power BI', 'SQL'],
    datasetSize: '500k Transactions',
    category: 'BI',
    insights: [
      'Analyzed transaction trends, user demographics, payment modes, and regional performance across India.',
      'Identified 15% high-value "churn-risk" customers.',
      'Increased targeted marketing campaign ROI by 22%.'
    ],
    imageUrl: '/projects/phonepe.png',
    githubUrl: 'https://github.com/JaideepSingh63/PhonePe_PowerBI_Dashboard',
    linkedinUrl: 'https://www.linkedin.com/posts/jaideep-singh-s7_building-a-phonepe-analytics-dashboard-activity-7405183364569264128-xG8z?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdisNkBAjBjHGe0QKDiRd8b5StoOhv8tvA'
  },
  {
    id: 'sales-forecast',
    title: 'InstaPer: AI Personality Prediction',
    description: 'Developed an AI-powered model that predicts personality traits by analyzing user behavior—specifically the posts and reels they engage with, like, and view on Instagram.',
    tools: ['Python', 'MLOps', 'Scikit-learn', 'Pandas', 'Numpy'],
    datasetSize: '1,500+ Unique User Profiles',
    category: 'ML',
    insights: [
      'Predicted personality traits (Big Five) based on content engagement patterns.',
      'Analyzed correlations between reels consumption and openness to experience.',
      'Achieved 82% validation accuracy on user-labeled personality datasets.'
    ],
    imageUrl: '/projects/instaper.png',
    githubUrl: 'https://github.com/JaideepSingh63/InstaPer-AI-Instagram-Personality-Prediction',
    linkedinUrl: 'https://www.linkedin.com/posts/jaideep-singh-s7_machinelearning-datascience-nlp-activity-7408423027354370048-CtRS?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdisNkBAjBjHGe0QKDiRd8b5StoOhv8tvA'
  },
  {
    id: 'crypto-dash',
    title: 'Clothing and Fashion Suggestion AI chatbot',
    description: 'An AI-powered chatbot designed to provide personalized clothing and fashion recommendations based on user preferences and style.',
    tools: ['Python', 'Streamlit', 'FastAPI', 'OpenRouter API', 'Requests'],
    datasetSize: "Real-time API",
    category: 'LLM',
    imageUrl: '/projects/fashion-chatbot.png',
    insights: [
      'Developed an AI-powered chatbot using Streamlit and FastAPI.',
      'Integrated OpenRouter API for LLM integration.',
      'Built a user-friendly interface for personalized clothing and fashion recommendations.'
    ],
    githubUrl: 'https://github.com/JaideepSingh63/Clothing-and-Fashion-Suggestion-AI-chatbot'
  }
];
