// Central configuration for the portfolio site
// All personal data, project data, certification URLs, social links and copy live here

export interface SkillItem {
  name: string;
  slug: string | null;
  description: string;
  isConcept?: boolean;
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  techSlugs: (string | null)[];
  githubUrl: string | null;
  previewType: 'abstract' | 'screenshots';
  previewConfig?: { type: 'regression' | 'classification' | 'fraud' };
  previewImages?: string[];
  previewAlt?: string;
}

export const siteConfig = {
  // Identity
  name: 'Prashant Kumar Sharma',
  role: 'Data Scientist',
  tagline: 'Turning Data Into Intelligence.',
  location: 'Delhi, India',
  email: 'sharmaprashant1696@gmail.com',
  phone: '7875496042',
  phoneHref: 'tel:7875496042',

  // Links
  github: 'https://github.com/sharmaprashant1696',
  linkedin: 'https://www.linkedin.com/in/prashant-kumar-sharma-a56970146/',
  liveSite: 'https://sharmaprashant1696.github.io/Portfolio/',
  allProjectsUrl: 'https://github.com/sharmaprashant1696/Data-Science',
  resumeUrl: 'https://github.com/sharmaprashant1696/Resume/blob/main/prashant%20resume.pdf',

  // Professional summary
  summary: 'Entry-level Data Scientist with a 3-month data science internship at Madrid Software and a completed data science course (July 2025 – March 2026). Strong foundation in data cleaning, exploratory data analysis, feature engineering and predictive modeling using Python, SQL and Excel with VBA automation, with data visualization in Power BI, Tableau and Python. Hands-on with AI tools and local LLMs (Ollama, Qwen, Gemma) for analysis, automation and content generation. Seeking an entry-level Data Scientist role to apply analytical and problem-solving skills in a growth-oriented organization.',

  // AI/LLM statement
  aiStatement: 'I have explored local LLMs and generative AI workflows using tools such as Ollama, ComfyUI and FLUX.',

  // Counters (sourced quantities only)
  counters: [
    { label: 'Months Internship', value: 3, suffix: '' },
    { label: 'Projects', value: 5, suffix: '' },
    { label: 'IBM Certifications', value: 4, suffix: '' },
    { label: 'Workflow Steps', value: 7, suffix: '' },
  ],

  // About facts
  aboutFacts: [
    { label: 'Location', value: 'Delhi, India' },
    { label: 'Education', value: 'B.E. Electronics & Telecommunication (2021)' },
    { label: 'Seeking', value: 'Entry-level Data Scientist role' },
  ],

  // Navigation sections
  sections: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'ai-lab', label: 'AI Lab', href: '#ai-lab' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'certifications', label: 'Certifications', href: '#certifications' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  // Skills categories and items
  skills: [
    {
      category: 'Programming',
      items: [
        { name: 'Python', slug: 'python', description: 'Data cleaning, EDA and predictive modelling' },
        { name: 'SQL', slug: 'postgresql', description: 'Querying, joins and data transformation' },
      ],
    },
    {
      category: 'Libraries & Frameworks',
      items: [
        { name: 'NumPy', slug: 'numpy', description: 'Numerical computing and array operations' },
        { name: 'Pandas', slug: 'pandas', description: 'Data manipulation and analysis' },
        { name: 'Matplotlib', slug: 'matplotlib', description: 'Static and interactive visualizations' },
        { name: 'Seaborn', slug: null, description: 'Statistical data visualization' },
        { name: 'Scikit-learn', slug: 'scikitlearn', description: 'Machine learning algorithms and tools' },
      ],
    },
    {
      category: 'Data Science',
      items: [
        { name: 'Data Cleaning', slug: null, description: 'Handle missing values, duplicates, outliers', isConcept: true },
        { name: 'Feature Engineering', slug: null, description: 'Create and transform features; encode categorical variables', isConcept: true },
        { name: 'Exploratory Data Analysis (EDA)', slug: null, description: 'Understand structure, distributions and relationships', isConcept: true },
        { name: 'Predictive Modelling', slug: null, description: 'Build regression and classification models', isConcept: true },
        { name: 'Regression', slug: null, description: 'Continuous target prediction', isConcept: true },
        { name: 'Classification', slug: null, description: 'Categorical target prediction', isConcept: true },
        { name: 'Model Evaluation', slug: null, description: 'Accuracy, Precision, Recall, F1-Score, ROC-AUC', isConcept: true },
      ],
    },
    {
      category: 'Data Visualization & Business Intelligence',
      items: [
        { name: 'Power BI', slug: 'powerbi', description: 'Interactive dashboards and reports' },
        { name: 'Tableau', slug: 'tableau', description: 'Visual analytics and dashboards' },
        { name: 'Microsoft Excel', slug: 'microsoft-excel', description: 'Spreadsheets, pivot tables, charts' },
        { name: 'Pivot Tables', slug: null, description: 'Summarize and analyze large datasets', isConcept: true },
        { name: 'Power Query', slug: null, description: 'Data connection and transformation', isConcept: true },
      ],
    },
    {
      category: 'Automation & Development',
      items: [
        { name: 'VBA', slug: null, description: 'Excel automation and macros', isConcept: true },
        { name: 'Excel Macros', slug: null, description: 'Automate repetitive spreadsheet tasks', isConcept: true },
        { name: 'Python Automation', slug: 'python', description: 'Scripting for data pipelines and workflows' },
        { name: 'Jupyter Notebook', slug: 'jupyter', description: 'Interactive development and analysis' },
        { name: 'Git', slug: 'git', description: 'Version control and collaboration' },
        { name: 'Visual Studio Code', slug: 'visualstudiocode', description: 'Code editor and development environment' },
        { name: 'OpenCode', slug: null, description: 'AI-assisted coding workflows', isConcept: true },
      ],
    },
    {
      category: 'AI & Generative AI',
      items: [
        { name: 'ChatGPT', slug: 'openai', description: 'Analysis, automation, content generation' },
        { name: 'Claude', slug: 'anthropic', description: 'Analysis, automation, content generation' },
        { name: 'DeepSeek', slug: 'deepseek', description: 'Code and reasoning tasks' },
        { name: 'Qwen', slug: 'qwen', description: 'Local LLM for portfolio generation and tasks' },
        { name: 'Gemma', slug: 'gemma', description: 'Local lightweight language models' },
        { name: 'Ollama', slug: 'ollama', description: 'Local LLM runtime and model management' },
        { name: 'FLUX', slug: 'flux', description: 'High-quality image generation' },
        { name: 'ComfyUI', slug: 'comfyui', description: 'Node-based generative media workflows' },
        { name: 'Wan 2.1 / 2.2', slug: 'wan', description: 'AI video generation' },
        { name: 'Kaggle', slug: 'kaggle', description: 'Competitions, datasets, LLM deployment' },
      ],
    },
  ],

  // Experience
  experience: [
    {
      role: 'Data Science Intern',
      company: 'Madrid Software',
      location: 'Saket, Delhi',
      startDate: 'April 2026',
      endDate: 'June 2026',
      duration: '3 Months',
      bullets: [
        'Worked on real-world data science projects involving data analysis, regression and classification tasks.',
        'Performed data cleaning, feature engineering, exploratory data analysis and model evaluation.',
        'Implemented algorithms such as Logistic Regression, Decision Tree, Random Forest and Gradient Boosting.',
        'Conducted hyperparameter tuning to improve model performance.',
        'Automated data preprocessing and reporting tasks using Excel VBA macros, reducing manual effort and improving workflow efficiency.',
        'Developed VBA scripts to clean, format and transform datasets before analysis.',
      ],
    },
    {
      role: 'System Analyst',
      company: 'V-IT Solution',
      location: 'Ghaziabad',
      startDate: 'April 2023',
      endDate: 'May 2024',
      duration: '1 Year 2 Months',
      bullets: [
        'Analyzed system workflows and supported technical issue resolution.',
        'Assisted in data handling, reporting and process optimization tasks.',
        'Coordinated with cross-functional teams to improve operational efficiency.',
      ],
    },
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: 'Flight Fare Prediction',
      category: 'Regression',
      description: 'Built a regression model to predict airline ticket prices using historical flight data and feature engineering techniques.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
      techSlugs: ['python', 'pandas', 'numpy', 'scikitlearn'],
      githubUrl: 'https://github.com/sharmaprashant1696/Data-Science/tree/main/Machine_Learning_projects/Flight%20Price%20Prediction',
      previewType: 'abstract',
      previewConfig: { type: 'regression' },
    },
    {
      id: 2,
      title: 'Titanic Survival Prediction',
      category: 'Classification',
      description: 'Developed a classification model to predict passenger survival using demographic and travel-related features.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
      techSlugs: ['python', 'pandas', 'numpy', 'scikitlearn'],
      githubUrl: 'https://github.com/sharmaprashant1696/Data-Science/tree/main/Machine_Learning_projects/Titanic_Survival_Prediction',
      previewType: 'abstract',
      previewConfig: { type: 'classification' },
    },
    {
      id: 3,
      title: 'SpaceX Falcon 9 Landing Prediction',
      category: 'Classification',
      description: 'Created a classification model to predict successful rocket landing based on mission and payload parameters.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
      techSlugs: ['python', 'pandas', 'numpy', 'scikitlearn'],
      githubUrl: null,
      previewType: 'abstract',
      previewConfig: { type: 'classification' },
    },
    {
      id: 4,
      title: 'Warranty Claims Fraud Detection',
      category: 'Classification',
      description: 'Designed a fraud detection model to classify fraudulent warranty claims using customer and claim history data.',
      technologies: ['Python', 'Pandas', 'Scikit-learn'],
      techSlugs: ['python', 'pandas', 'scikitlearn'],
      githubUrl: null,
      previewType: 'abstract',
      previewConfig: { type: 'fraud' },
    },
    {
      id: 5,
      title: 'Excel Automation Dashboard Using VBA',
      category: 'Data Automation and Visualization',
      description: 'Built an automated Excel dashboard using VBA to clean, process and visualize large datasets. Created macros to generate reports, apply filters and update charts dynamically.',
      technologies: ['Microsoft Excel', 'VBA', 'Macros'],
      techSlugs: ['microsoft-excel', null, null],
      githubUrl: 'https://github.com/sharmaprashant1696/Data-Science/tree/main/Excel%20Dashboards',
      previewType: 'screenshots',
      previewImages: [
        '/images/projects/1.Source_data_Dashboard.png',
        '/images/projects/2.AMAZON_Dashboard.png',
        '/images/projects/3.coffee_data_Dashboard.png',
      ],
      previewAlt: 'Screenshot of an Excel dashboard from the project repository.',
    },
  ],

  // Workflow steps
  workflowSteps: [
    {
      id: 1,
      title: 'Exploratory Data Analysis',
      short: 'EDA',
      description: 'Understand structure, distributions and relationships before modelling.',
    },
    {
      id: 2,
      title: 'Data Cleaning',
      short: 'Clean',
      description: 'Handle missing values, duplicates and outliers.',
    },
    {
      id: 3,
      title: 'Feature Engineering',
      short: 'Features',
      description: 'Create and transform features; encode categorical variables.',
    },
    {
      id: 4,
      title: 'Train / Test Split',
      short: 'Split',
      description: 'Hold out unseen data so models are judged fairly.',
    },
    {
      id: 5,
      title: 'Model Training',
      short: 'Train',
      description: 'Algorithms such as Logistic Regression, Decision Tree, Random Forest and Gradient Boosting.',
    },
    {
      id: 6,
      title: 'Model Evaluation',
      short: 'Evaluate',
      description: 'Accuracy, Precision, Recall, F1-Score and ROC-AUC.',
    },
    {
      id: 7,
      title: 'Hyperparameter Tuning',
      short: 'Tune',
      description: 'Tune model settings to improve performance.',
    },
  ],

  // AI Lab content
  aiLab: {
    assistants: [
      { name: 'ChatGPT', slug: 'openai', description: 'Used for analysis, automation and content generation.' },
      { name: 'Claude', slug: 'anthropic', description: 'Used for analysis, automation and content generation.' },
      { name: 'DeepSeek', slug: 'deepseek', description: 'Used for code and reasoning tasks.' },
    ],
    localLLMs: [
      { name: 'Qwen 3.5 & 3.8', slug: 'qwen', description: 'Used for portfolio generation and other tasks.' },
      { name: 'Gemma 3 & Gemma 4', slug: 'gemma', description: 'Local lightweight language models.' },
      { name: 'Ollama', slug: 'ollama', description: 'Local LLM runtime and model management.' },
    ],
    generativeMedia: [
      { name: 'FLUX with ComfyUI', slug: 'flux', description: 'Image generation via node-based workflows.' },
      { name: 'Wan 2.1 / 2.2', slug: 'wan', description: 'AI video generation.' },
    ],
    deployment: [
      { name: 'Kaggle', slug: 'kaggle', description: 'Used for LLM deployment.' },
    ],
    closingStatement: 'I have explored local LLMs and generative AI workflows using tools such as Ollama, ComfyUI and FLUX.',
  },

  // Education
  education: [
    {
      title: 'Data Science Course',
      institution: null,
      startDate: 'July 2025',
      endDate: 'March 2026',
      description: 'Completed a data science course that built the foundation reflected in the skills above: Python, SQL, NumPy and Pandas, data cleaning, exploratory data analysis, feature engineering, regression and classification modelling with Scikit-learn, and model evaluation.',
    },
    {
      title: 'Bachelor of Engineering in Electronics & Telecommunication',
      institution: 'Army Institute of Technology, Pune',
      startDate: null,
      endDate: '2021',
      description: 'Graduated 2021 — Percentage: 63.3%.',
    },
  ],

  // Certifications
  certifications: [
    {
      title: 'Machine Learning with Python',
      issuer: 'IBM',
      credlyUrl: 'https://www.credly.com/badges/b8d2a734-afa7-406f-8de5-51da05c4b01c',
      icon: 'ibm',
      accentColor: '#0F62FE',
    },
    {
      title: 'Python for Data Science',
      issuer: 'IBM',
      credlyUrl: 'https://www.credly.com/badges/6be56ce5-e431-4307-ad9e-ba4310c5df9e',
      icon: 'ibm',
      accentColor: '#0F62FE',
    },
    {
      title: 'Data Visualization with Python',
      issuer: 'IBM',
      credlyUrl: 'https://www.credly.com/badges/b4e9c566-98b6-44aa-bab9-690c6a5b4075',
      icon: 'ibm',
      accentColor: '#0F62FE',
    },
    {
      title: 'Data Analysis with Python',
      issuer: 'IBM',
      credlyUrl: 'https://www.credly.com/badges/022f444c-0914-42dd-9cfc-2211eaca5bbf',
      icon: 'ibm',
      accentColor: '#0F62FE',
    },
  ],

  // SEO
  seo: {
    title: 'Prashant Kumar Sharma — Data Scientist',
    description: 'Entry-level Data Scientist with a 3-month data science internship at Madrid Software and a completed data science course (July 2025 – March 2026). Strong foundation in data cleaning, exploratory data analysis, feature engineering and predictive modeling using Python, SQL and Excel with VBA automation.',
    canonicalUrl: 'https://sharmaprashant1696.github.io/Portfolio/',
    ogImage: '/images/og-image.png',
  },
};

// Helper to check if a URL is valid HTTPS
export function isValidHttpsUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const u = new URL(url);
    return u.protocol === 'https:';
  } catch {
    return false;
  }
}

// Helper for base path
export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  if (!basePath) return path;
  return `${basePath}${path}`;
}