export interface Concept {
  id: string;
  word: string;
  title: string;
  explanation: string;
  visualType?: 'bar' | 'line' | 'pie' | 'scatter' | 'network' | 'none'; // Optional visual hint for the modal
}

export const concepts: Concept[] = [
  {
    id: "kpi",
    word: "KPI",
    title: "Key Performance Indicator",
    explanation: "A quantifiable measure used to evaluate the success of an organization, employee, etc. in meeting objectives for performance.",
    visualType: "line"
  },
  {
    id: "regression",
    word: "Regression",
    title: "Linear & Logistic Regression",
    explanation: "A statistical method that attempts to determine the strength and character of the relationship between one dependent variable and a series of other variables.",
    visualType: "scatter"
  },
  {
    id: "ml",
    word: "Machine Learning",
    title: "Machine Learning Concepts",
    explanation: "The study of computer algorithms that can improve automatically through experience and by the use of data.",
    visualType: "network"
  },
  {
    id: "nn",
    word: "Neural Networks",
    title: "Artificial Neural Networks",
    explanation: "Computing systems inspired by the biological neural networks that constitute animal brains, used to estimate functions that depend on a large number of inputs.",
    visualType: "network"
  },
  {
    id: "barchart",
    word: "Bar Chart",
    title: "Categorical Data Visualization",
    explanation: "A chart or graph that presents categorical data with rectangular bars with heights or lengths proportional to the values that they represent.",
    visualType: "bar"
  },
  {
    id: "sql",
    word: "SQL",
    title: "Structured Query Language",
    explanation: "A domain-specific language used in programming and designed for managing data held in a relational database management system.",
    visualType: "none"
  },
  {
    id: "python",
    word: "Python",
    title: "Python for Data Science",
    explanation: "A high-level, general-purpose programming language widely used in data science for its powerful libraries like Pandas, NumPy, and Scikit-Learn.",
    visualType: "none"
  },
  {
    id: "stats",
    word: "Statistics",
    title: "Statistical Analysis",
    explanation: "The discipline that concerns the collection, organization, analysis, interpretation, and presentation of data.",
    visualType: "pie"
  },
  {
    id: "cleaning",
    word: "Data Cleaning",
    title: "Data Preprocessing",
    explanation: "The process of fixing or removing incorrect, corrupted, incorrectly formatted, duplicate, or incomplete data within a dataset.",
    visualType: "none"
  },
  {
    id: "forecasting",
    word: "Forecasting",
    title: "Time Series Forecasting",
    explanation: "The process of making predictions of the future based on past and present data and most commonly by analysis of trends.",
    visualType: "line"
  },
  {
    id: "abtesting",
    word: "A/B Testing",
    title: "A/B Testing Methodology",
    explanation: "A user experience research methodology consisting of a randomized experiment with two variants, A and B, which are the control and variation.",
    visualType: "bar"
  },
  {
    id: "powerbi",
    word: "Power BI",
    title: "Microsoft Power BI",
    explanation: "An interactive data visualization software product developed by Microsoft with a primary focus on business intelligence.",
    visualType: "pie"
  },
  {
    id: "dataviz",
    word: "Data Visualization",
    title: "Visual Data Storytelling",
    explanation: "The graphical representation of information and data. By using visual elements like charts, graphs, and maps, it provides an accessible way to see and understand trends, outliers, and patterns.",
    visualType: "scatter"
  },
  {
    id: "clustering",
    word: "Clustering",
    title: "K-Means & Hierarchical Clustering",
    explanation: "The task of grouping a set of objects in such a way that objects in the same group are more similar to each other than to those in other groups.",
    visualType: "scatter"
  },
  {
    id: "dashboard",
    word: "Dashboard",
    title: "Interactive Dashboards",
    explanation: "A type of graphical user interface which often provides at-a-glance views of key performance indicators relevant to a particular objective or business process.",
    visualType: "bar"
  }
];
