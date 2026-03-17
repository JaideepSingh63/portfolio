export interface Concept {
  id: string;
  word: string;
  title: string;
  explanation: string;
  detailedDescription?: string;
  keyTakeaways?: string[];
  useCases?: string[];
  visualType?: 'bar' | 'line' | 'pie' | 'scatter' | 'network' | 'none';
}

export const concepts: Concept[] = [
  {
    id: "kpi",
    word: "KPI",
    title: "Key Performance Indicator",
    explanation: "A quantifiable measure used to evaluate the success of an organization or specific activity in meeting objectives.",
    detailedDescription: "KPIs are the vital signs of a business. They provide a clear bridge between abstract strategy and day-to-day operations. In data science, defining the right KPI is often more important than the model itself, as it ensures you are optimizing for the right business outcome.",
    keyTakeaways: [
      "Must be quantifiable and measurable.",
      "Directly linked to strategic business goals.",
      "Provides actionable insights for stakeholders."
    ],
    useCases: [
      "Customer Churn Rate for SaaS products.",
      "Conversion Rate optimization for E-commerce.",
      "Inventory Turnover in supply chain management."
    ],
    visualType: "line"
  },
  {
    id: "regression",
    word: "Regression",
    title: "Linear & Logistic Regression",
    explanation: "Statistical methods used to model the relationship between a dependent variable and one or more independent variables.",
    detailedDescription: "Regression analysis is a fundamental tool in the data scientist's toolkit. Linear regression is typically used for predicting continuous values (like house prices), while Logistic regression is the go-to for classification tasks (like predicting if a transaction is fraudulent).",
    keyTakeaways: [
      "Linear regression predicts continuous numeric values.",
      "Logistic regression predicts probabilities for categories.",
      "Essential for understanding feature importance."
    ],
    useCases: [
      "Predicting future sales based on marketing spend.",
      "Determining life expectancy based on health factors.",
      "Credit scoring for loan approvals."
    ],
    visualType: "scatter"
  },
  {
    id: "nn",
    word: "Neural Networks",
    title: "Artificial Neural Networks",
    explanation: "Computing systems inspired by biological brains, designed to recognize patterns and learn complex relationships in data.",
    detailedDescription: "Neural Networks (NN) are the backbone of Deep Learning. By stacking layers of 'neurons' (mathematical functions), these models can learn non-linear patterns that traditional algorithms might miss. They excel in high-dimensional domains like computer vision and natural language processing.",
    keyTakeaways: [
      "Inspired by the biological structure of the brain.",
      "Consists of input, hidden, and output layers.",
      "Uses backpropagation to minimize predictive error."
    ],
    useCases: [
      "Facial Recognition on smartphones.",
      "Self-driving car navigation systems.",
      "Sophisticated spam filtering in email."
    ],
    visualType: "network"
  },
  {
    id: "forecasting",
    word: "Forecasting",
    title: "Time Series Forecasting",
    explanation: "The science of making predictions about the future based on historical data points collected over time.",
    detailedDescription: "Forecasting involves analyzing historical trends and seasonal patterns to predict future values. Unlike standard regression, it explicitly handles the 'time' factor, accounting for trends (long-term rise/fall) and seasonality (repeating short-term cycles).",
    keyTakeaways: [
      "Accounts for trend, seasonality, and residuals.",
      "Requires stationary data for many traditional models (ARIMA).",
      "Crucial for proactive resource planning."
    ],
    useCases: [
      "Predicting stock market fluctuations.",
      "Weather prediction and climate modeling.",
      "Staffing requirement projections for call centers."
    ],
    visualType: "line"
  },
  {
    id: "abtesting",
    word: "A/B Testing",
    title: "Experimental Methodology",
    explanation: "A randomized experiment comparing two versions (A and B) to determine which performs better for a specific metric.",
    detailedDescription: "A/B testing is the gold standard for data-driven decision making. By showing different versions of a product to different user groups simultaneously, we can statistically prove which changes lead to better outcomes, eliminating guesswork and personal bias.",
    keyTakeaways: [
      "Requires a clear hypothesis and success metric.",
      "Relies on statistical significance to validate results.",
      "Helps prevent costly mistakes by testing at scale."
    ],
    useCases: [
      "Testing headline variants for higher CTR.",
      "Optimizing checkout flows to reduce abandonment.",
      "Evaluating algorithm changes in recommendation engines."
    ],
    visualType: "bar"
  },
  {
    id: "clustering",
    word: "Clustering",
    title: "Unsupervised Learning",
    explanation: "Grouping data points into 'clusters' based on similarity, without requiring pre-labeled categories.",
    detailedDescription: "Clustering helps discover hidden structures in data. Unlike classification, we don't tell the model what the groups are; instead, the model identifies points that are 'close' to each other in a multi-dimensional space, perfect for discovering segments you didn't know existed.",
    keyTakeaways: [
      "No labels required (Unsupervised Learning).",
      "K-Means is the most common algorithm.",
      "Essential for exploratory data analysis."
    ],
    useCases: [
      "Segmenting customers by purchasing behavior.",
      "Anomaly detection in cybersecurity.",
      "Compressing images by grouping pixel colors."
    ],
    visualType: "scatter"
  },
  {
    id: "rf",
    word: "Random Forest",
    title: "Ensemble Learning",
    explanation: "Robust machine learning algorithm that builds multiple decision trees and merges them to get more accurate and stable predictions.",
    detailedDescription: "Random Forest is like a 'Wisdom of the Crowd' for data. By creating hundreds of individual decision trees and having them vote on the outcome, it significantly reduces the risk of overfitting (where a model learns noise instead of signal). It's one of the most reliable 'out-of-the-box' algorithms available.",
    keyTakeaways: [
      "Reduces overfitting through 'Bagging'.",
      "Handles missing values and outliers well.",
      "Excellent for both classification and regression."
    ],
    useCases: [
      "Predicting patient risk for diseases.",
      "Fraud detection in banking transactions.",
      "Estimating future house prices in real estate."
    ],
    visualType: "network"
  },
  {
    id: "pca",
    word: "PCA",
    title: "Dimensionality Reduction",
    explanation: "A technique used to emphasize variation and bring out strong patterns in a dataset by reducing the number of variables.",
    detailedDescription: "Principal Component Analysis (PCA) is like finding the most representative summary of a long book. In datasets with hundreds of columns, PCA compresses them into a few 'Principal Components' that retain most of the information, making large data easier to visualize and faster to process.",
    keyTakeaways: [
      "Simplifies complex data without losing key trends.",
      "Reduces computational cost for other models.",
      "Helps eliminate 'noise' from irrelevant features."
    ],
    useCases: [
      "Compressing low-resolution images for storage.",
      "Visualizing high-dimensional genetics data.",
      "Optimizing facial recognition algorithms."
    ],
    visualType: "scatter"
  },
  {
    id: "sql",
    word: "SQL",
    title: "Structured Query Language",
    explanation: "The standard language for managing and manipulating data stored in relational database management systems.",
    detailedDescription: "SQL is the universal language of data. Whether you're a data analyst or an engineer, SQL is the bridge that lets you talk to databases to retrieve exactly the information you need. Master level SQL involves writing complex joins and window functions to extract business intelligence from raw tables.",
    keyTakeaways: [
      "Declarative language focused on 'what' to get.",
      "The foundation of most data infrastructure.",
      "Essential for data cleaning and transformation (ETL)."
    ],
    useCases: [
      "Generating monthly financial reports.",
      "Tracking real-time user activity on websites.",
      "Syncing data between CRM and marketing platforms."
    ],
    visualType: "bar"
  },
  {
    id: "cleaning",
    word: "Data Cleaning",
    title: "Data Preprocessing",
    explanation: "The crucial step of identifying and correcting errors, inconsistencies, and missing values in raw data.",
    detailedDescription: "Data scientists spend 80% of their time cleaning data. This isn't just 'fixing mistakes'—it's about ensuring integrity. Dirty data leads to biased models and wrong business decisions. Systematic cleaning involves normalization, deduplication, and handling 'nulls'.",
    keyTakeaways: [
      "Garbage In, Garbage Out (Model quality = Data quality).",
      "Involves handling missing data and outliers.",
      "Crucial for ensuring statistical validity."
    ],
    useCases: [
      "Standardizing address formats across a global database.",
      "Removing duplicate entries in a customer list.",
      "Scaling features for distance-based ML models."
    ],
    visualType: "bar"
  },
  {
    id: "dashboard",
    word: "Dashboarding",
    title: "Data Visualization",
    explanation: "Creating interactive, visual interfaces that allow stakeholders to monitor and explore key metrics in real-time.",
    detailedDescription: "Dashboards are the cockpit of modern companies. A great dashboard isn't just 'pretty pictures'—it helps humans make decisions by highlighting what matters. It uses visual hierarchy to guide the viewer from high-level trends down to specific problem areas.",
    keyTakeaways: [
      "Design for the user's specific goals.",
      "Reduce 'cognitive load' through simple visuals.",
      "Enable 'drilling down' into detailed data points."
    ],
    useCases: [
      "Monitoring sales performance by region.",
      "Tracking server health for IT operations.",
      "Visualizing marketing funnel conversion rates."
    ],
    visualType: "pie"
  },
  {
    id: "nlp",
    word: "NLP",
    title: "Natural Language Processing",
    explanation: "A field of AI that gives computers the ability to understand, interpret, and generate human language.",
    detailedDescription: "NLP bridges the gap between human communication and computer code. From understanding the 'sentiment' of a tweet to translating languages in real-time, NLP uses linguistic rules and machine learning to process structured and unstructured text.",
    keyTakeaways: [
      "Processes both written and spoken language.",
      "Uses techniques like Tokenization and Lemmatization.",
      "Foundation for modern Large Language Models (LLMs)."
    ],
    useCases: [
      "Customer support chatbots (like ChatGPT).",
      "Analyzing movie reviews for sentiment.",
      "Voice-controlled assistants like Alexa/Siri."
    ],
    visualType: "network"
  },
  {
    id: "deeplearning",
    word: "Deep Learning",
    title: "Hierarchical Learning",
    explanation: "A subset of machine learning using multi-layered neural networks to learn automatically from unstructured data.",
    detailedDescription: "Deep Learning is what makes 'magic' happen in tech. By stacking many layers of artificial neurons, these models can automatically learn the features that matter (like edges in a photo or concepts in text) without human intervention. It’s the engine behind modern AI breakthroughs.",
    keyTakeaways: [
      "Requires large datasets to be effective.",
      "Often requires significant GPU computing power.",
      "Automatically extracts features from raw data."
    ],
    useCases: [
      "AlphaGo’s mastery of complex games.",
      "Real-time object detection in webcam feeds.",
      "Generating realistic images from text prompts."
    ],
    visualType: "network"
  },
  {
    id: "bigdata",
    word: "Big Data",
    title: "High-Volume Data Systems",
    explanation: "Extremely large datasets that may be analyzed computationally to reveal patterns, trends, and associations.",
    detailedDescription: "Big Data isn't just 'lots of data'—it's data so large or complex that traditional processing software can't handle it. It's often defined by the '3 Vs': Volume (Amount), Velocity (Speed), and Variety (Types). Systems like Spark and Hadoop were built specifically for this.",
    keyTakeaways: [
      "Defined by Volume, Velocity, and Variety.",
      "Requires distributed computing (parallel processing).",
      "Unlocks hidden insights impossible with small samples."
    ],
    useCases: [
      "Analyzing trillions of credit card swipes for fraud.",
      "Personalizing Spotify recommendations for millions.",
      "Processing genomic sequences for personalized medicine."
    ],
    visualType: "bar"
  },
  {
    id: "had",
    word: "Hadoop",
    title: "Distributed Computing",
    explanation: "Open-source framework that allows for the distributed processing of large data sets across clusters of computers.",
    detailedDescription: "Hadoop was the first giant to make Big Data accessible. It works by breaking a massive task into tiny pieces, sending them to a cluster of standard servers, and then gathering the results. It's built for reliability—even if one server fails, the task continues.",
    keyTakeaways: [
      "HDFS: Stores data across multiple machines.",
      "MapReduce: Processes data in parallel.",
      "Scale-out architecture (add more machines easily)."
    ],
    useCases: [
      "Storing decades of archival data cheaply.",
      "Running complex batch jobs over massive logs.",
      "Search engine indexing of the entire web."
    ],
    visualType: "network"
  },
  {
    id: "ethics",
    word: "Data Ethics",
    title: "Algorithmic Responsibility",
    explanation: "The branch of ethics that addresses the generation, collection, and analysis of data to ensure fairness and privacy.",
    detailedDescription: "As data scientists, we hold immense power. AI can inherit human biases, leading to unfair decisions in hiring, policing, and lending. Data Ethics is the practice of auditing models for bias, ensuring user privacy (GDPR), and being transparent about how decisions are made.",
    keyTakeaways: [
      "Privacy is a fundamental right (GDPR/CCPA).",
      "Check for bias in training data and model outputs.",
      "Transparency: Can you explain why the model said NO?"
    ],
    useCases: [
      "Auditing hiring AI for gender/race neutrality.",
      "Implementing Differential Privacy for user data.",
      "Ensuring 'The Right to be Forgotten' in databases."
    ],
    visualType: "pie"
  },
  {
    id: "python",
    word: "Python",
    title: "Data Science Language",
    explanation: "High-level programming language that has become the gold standard for data science and machine learning.",
    detailedDescription: "Python won the data science war because of its community and libraries. Packages like Pandas (Data), Scikit-Learn (ML), and PyTorch (Deep Learning) allow data scientists to focus on solving problems rather than writing complex low-level code.",
    keyTakeaways: [
      "Simple, readable syntax similar to English.",
      "Massive ecosystem of data-focused libraries.",
      "Used for prototyping, analysis, and production."
    ],
    useCases: [
      "Building machine learning pipelines.",
      "Automating repetitive Excel reports.",
      "Scraping the web for market research data."
    ],
    visualType: "line"
  },
  {
    id: "pandas",
    word: "Pandas",
    title: "Data Manipulation Library",
    explanation: "Fast, powerful, and easy-to-use open source data analysis and manipulation tool, built on top of the Python language.",
    detailedDescription: "Pandas is the 'Excel of Python'. Its primary structure, the 'DataFrame', allows you to manipulate tables of data with incredible speed. You can filter millions of rows, join disparate datasets, and perform complex math across entire columns with single lines of code.",
    keyTakeaways: [
      "DataFrames are flexible 2D data structures.",
      "Optimized for speed and handling 'missing' data.",
      "Essential for the 'EDA' phase of any project."
    ],
    useCases: [
      "Merging customer lists from different sources.",
      "Calculating rolling averages for financial data.",
      "Reshaping data for visualization libraries."
    ],
    visualType: "bar"
  },
  {
    id: "pbi",
    word: "Power BI",
    title: "Business Intelligence Tool",
    explanation: "A business analytics service by Microsoft that provides interactive visualizations and business intelligence capabilities.",
    detailedDescription: "Power BI turns data into stories. It excels at connecting to hundreds of data sources—everything from CSVs to giant SQL clouds—and creating interactive reports that executives can use on their phones or tablets to make instant strategic decisions.",
    keyTakeaways: [
      "Integrates perfectly with the Microsoft ecosystem.",
      "DAX: Powerful formula language for calculations.",
      "Easy to share and publish across organizations."
    ],
    useCases: [
      "Building executive-level performance trackers.",
      "Tracking inventory across multiple warehouses.",
      "Analyzing quarterly revenue vs. target goals."
    ],
    visualType: "pie"
  },
  {
    id: "cloud",
    word: "Cloud Computing",
    title: "On-Demand Data Scaling",
    explanation: "Delivery of computing services (servers, storage, databases, networking) over the internet to offer faster innovation and scale.",
    detailedDescription: "The cloud means you don't need a supercomputer in your room. Platforms like AWS, Azure, and GCP allow data scientists to spin up 1,000 servers for an hour to train a massive model, then shut them down. It’s the ultimate enabler for modern, scalable data projects.",
    keyTakeaways: [
      "Pay for only what you use (Cost efficiency).",
      "Instant access to cutting-edge AI hardware.",
      "Global reach: Deploy models to the world in minutes."
    ],
    useCases: [
      "Training complex models on large clusters.",
      "Storing petabytes of data in S3 'Buckets'.",
      "Hosting a live API for your machine learning model."
    ],
    visualType: "network"
  },
  {
    id: "stat",
    word: "Statistics",
    title: "Inference & Probability",
    explanation: "The mathematical science of data collection, organization, analysis, and interpretation.",
    detailedDescription: "Statistics is the soul of data science. Without it, you’re just guessing. It allows us to determine if a result is 'statistically significant' (real) or just a fluke. From calculating averages to performing complex Bayesian inference, statistics provides the guardrails for truth.",
    keyTakeaways: [
      "Probability helps manage uncertainty in data.",
      "Inference: Drawing conclusions about a large group from a small sample.",
      "Standard Deviation: Measuring how 'spread out' the data is."
    ],
    useCases: [
      "Determining if a new drug is effective.",
      "Calculating the risk of a stock portfolio.",
      "A/B testing user interface changes."
    ],
    visualType: "line"
  },
  {
    id: "viz",
    word: "Data Storytelling",
    title: "Narrative Visualization",
    explanation: "The ability to communicate insights clearly and effectively through a combination of data, visuals, and narrative.",
    detailedDescription: "A model that can't be explained is useless. Data storytelling is the bridge between the technical 'how' and the business 'why'. It involves choosing the right chart (Bar vs Line), the right colors, and a clear narrative to convince stakeholders to take action.",
    keyTakeaways: [
      "Data + Visuals + Narrative = Change in behavior.",
      "Don't overwhelm; highlight the 'so what?'.",
      "Choose visuals that minimize technical jargon."
    ],
    useCases: [
      "Presenting quarterly findings to a board of directors.",
      "Creating public health infographics.",
      "Visualizing user journey pain points for UX designers."
    ],
    visualType: "bar"
  },
  {
    id: "governance",
    word: "Governance",
    title: "Data Stewardship",
    explanation: "The overall management of the availability, usability, integrity, and security of data used in an enterprise.",
    detailedDescription: "Data Governance ensures data is a reliable asset. In large companies, 'Data Governance' defines who owns which data, how it's documented, and who is allowed to see it. It's the boring but essential infrastructure that makes 'Trusted AI' possible.",
    keyTakeaways: [
      "Master Data Management (One source of truth).",
      "Meta-data: Data that describes your data.",
      "Compliance: Keeping data secure and legal."
    ],
    useCases: [
      "Enforcing data privacy rules for customer info.",
      "Standardizing terminology across departments.",
      "Auditing data access for security compliance."
    ],
    visualType: "pie"
  },
  {
    id: "pipelines",
    word: "Pipelines",
    title: "Data Engineering (ETL)",
    explanation: "The automated process of moving data from source systems to a destination where it can be analyzed.",
    detailedDescription: "Pipelines are the 'plumbing' of data. Most data lives in messy silos. Pipelines (Extract, Transform, Load) automate the flow—pulling data from APIs, cleaning it in flight, and landing it in a 'Data Warehouse' where it's ready for a data scientist to use.",
    keyTakeaways: [
      "ETL: Extract, Transform, and Load.",
      "Automates repetitive data movement tasks.",
      "Ensures data is always fresh and ready for use."
    ],
    useCases: [
      "Syncing sales from Shopify to a SQL database.",
      "Automating daily updates for a company dashboard.",
      "Streaming live social media data for sentiment analysis."
    ],
    visualType: "network"
  },
  {
    id: "deploy",
    word: "Deployment",
    title: "Model Production",
    explanation: "The process of integrating a machine learning model into a production environment where it can impact real users.",
    detailedDescription: "A model in a notebook is a prototype; a deployed model is a product. Deployment (MLOps) involves packaging your code so it's reliable, scalable, and secure. It’s when your hard work finally starts making real-time predictions for real human beings.",
    keyTakeaways: [
      "CI/CD: Automating model updates and testing.",
      "Monitoring: Tracking model performance in 'the wild'.",
      "Creating APIs so other apps can use your model."
    ],
    useCases: [
      "Embedding a recommendation engine into an app.",
      "Putting an image recognizer on a security camera.",
      "Launching a customer churn prediction service."
    ],
    visualType: "bar"
  }
];
