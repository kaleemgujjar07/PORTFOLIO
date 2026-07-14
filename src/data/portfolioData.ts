export interface Project {
  title: string;
  description: string;
  techStack: string[];
  link: string;
  githubLink: string;
  highlightColor?: string; // e.g. '#00d9ff', '#f59e0b', '#a78bfa'
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number }[];
}

export interface CredentialItem {
  title: string;
  organization: string;
  duration: string;
  description: string;
  type: 'experience' | 'education' | 'certification';
}

export const portfolioData = {
  personal: {
    name: "Muhammad",
    lastName: "Kaleem",
    fullName: "Muhammad Kaleem",
    title: "ML & Data Science Engineer",
    subTitle: "MACHINE LEARNING · AI · DATA SCIENCE",
    bio: "Turning raw data into intelligent, decision-ready systems — specializing in machine learning, data science, and AI-driven solutions, backed by a year of hands-on experience building production applications on the MERN stack.",
    about: "I'm Muhammad Kaleem, a machine learning and data science practitioner who also brings a year of professional MERN stack development experience. My focus is extracting signal from data — from exploratory analysis and model building to deploying intelligent systems that make real decisions.",
    location: "FAISALABAD, PAKISTAN",
    locationCoords: "31.4504° N, 73.1350° E",
    timezone: "GMT+5:00",
    socials: {
      github: "https://github.com/kaleemgujjar07",
      linkedin: "https://www.linkedin.com/in/muhammadkaleem217/",
      email: "mailto:gujjarkaleem37@gmail.com",
      phone: "+92-323-7002575"
    }
  },
  projects: [
    {
      title: "AG News Classification (NLP)",
      description: "A text classification engine that sorts news headlines into four categories — World, Sports, Business, and Sci/Tech — using classical natural language processing methods.",
      techStack: ["Python", "NLP", "Scikit-learn"],
      link: "https://github.com/kaleemgujjar07/Ag_news_classification_NLP",
      githubLink: "https://github.com/kaleemgujjar07/Ag_news_classification_NLP",
      highlightColor: "#f59e0b"
    },
    {
      title: "Cancer Detection",
      description: "A diagnostic machine learning pipeline for breast cancer classification, spanning data ingestion, preprocessing, exploratory visualization, feature scaling, and a Logistic Regression model.",
      techStack: ["Python", "Pandas", "Scikit-learn", "Jupyter Notebook"],
      link: "https://github.com/kaleemgujjar07/cancer-detection",
      githubLink: "https://github.com/kaleemgujjar07/cancer-detection",
      highlightColor: "#10b981"
    },
    {
      title: "UK Accident Analysis",
      description: "An in-depth exploratory study of UK road traffic accidents from 2020–2024, dissecting over 1.2 million casualty-level records across temporal, severity, demographic, vehicular, and spatial dimensions.",
      techStack: ["Python", "Pandas", "Data Visualization"],
      link: "https://colab.research.google.com/drive/17P4DZt3V9Iopm1qeqYz4f20k5xvFIcvs",
      githubLink: "https://github.com/kaleemgujjar07/UK-ACCIDENT-ANALYSIS",
      highlightColor: "#a78bfa"
    },
    {
      title: "Census Analysis",
      description: "A meticulous census dataset audit that resolves missing records through logical inference and family-based reasoning rather than blunt imputation.",
      techStack: ["Python", "Pandas", "Data Cleaning"],
      link: "https://github.com/kaleemgujjar07/Census_analysis",
      githubLink: "https://github.com/kaleemgujjar07/Census_analysis",
      highlightColor: "#ec4899"
    },
    {
      title: "Final Year Project",
      description: "An AI-driven ECO-ERP-SYSTEM built on the MERN stack, engineered for autonomous database querying, real-time inventory management, and an intelligent shopping assistant.",
      techStack: ["MongoDB", "Express.js", "React", "Node.js", "AI/LLM Integration"],
      link: "https://github.com/kaleemgujjar07/FINAL-YEAR-PROJECT",
      githubLink: "https://github.com/kaleemgujjar07/FINAL-YEAR-PROJECT",
      highlightColor: "#00d9ff"
    },
    {
      title: "LeetCode Solutions",
      description: "A curated archive of data structures and algorithms challenges, implemented and refined in both Python and JavaScript.",
      techStack: ["Python", "JavaScript", "Data Structures", "Algorithms"],
      link: "https://github.com/kaleemgujjar07/leetcode",
      githubLink: "https://github.com/kaleemgujjar07/leetcode",
      highlightColor: "#f43f5e"
    }
  ] as Project[],
  skills: [
    {
      category: "AI & Data Science",
      skills: [
        { name: "Python", level: 92 },
        { name: "Pandas / NumPy", level: 90 },
        { name: "Scikit-learn", level: 85 },
        { name: "Supervised Learning & Classification", level: 85 },
        { name: "Exploratory Data Analysis", level: 90 },
        { name: "Matplotlib / Seaborn / Power BI", level: 82 }
      ]
    },
    {
      category: "Backend (MERN)",
      skills: [
        { name: "Node.js / Express.js", level: 88 },
        { name: "MongoDB / Mongoose ODM", level: 85 },
        { name: "MySQL", level: 78 },
        { name: "REST APIs", level: 88 }
      ]
    },
    {
      category: "Frontend (MERN)",
      skills: [
        { name: "React.js / Next.js", level: 92 },
        { name: "JavaScript (ES6+)", level: 88 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Responsive Web Design", level: 88 }
      ]
    },
    {
      category: "Tools & Platforms",
      skills: [
        { name: "Kaggle", level: 85 },
        { name: "Google Colab", level: 90 },
        { name: "Git / GitHub", level: 88 },
        { name: "VS Code", level: 90 }
      ]
    }
  ] as SkillGroup[],
  credentials: [
    {
      title: "MERN Stack Developer",
      organization: "Inceptious Software House Pvt Ltd, Faisalabad",
      duration: "July 2024 — June 2025",
      description: "Built and maintained full-stack web applications using MongoDB, Express.js, React, and Node.js, contributing to production features and API development.",
      type: "experience"
    },
    {
      title: "B.S. in Computer Science",
      organization: "Government College University, Faisalabad",
      duration: "2022 — 2026",
      description: "Completed graduation with a focus on Software Engineering, Database Systems, and Distributed Computing.",
      type: "education"
    },
    {
      title: "Data Analytics Program",
      organization: "Leverify Quest",
      duration: "5 Weeks",
      description: "Completed an intensive Data Analytics program covering core analytical concepts through practical assignments and hands-on projects.",
      type: "certification"
    },
    {
      title: "Data Science Job Simulation",
      organization: "BCG (Forage)",
      duration: "June 2026",
      description: "Completed a customer churn analysis for a simulated client using Python, Pandas, and NumPy — engineered a random forest model and delivered an executive summary of findings.",
      type: "certification"
    },
    {
      title: "Data Analytics Job Simulation",
      organization: "Quantium (Forage)",
      duration: "April 2026",
      description: "Performed data preparation and customer analytics on transaction data, identified benchmark stores for uplift testing, and produced commercial insight reports.",
      type: "certification"
    }
  ] as CredentialItem[],
  kiroResponses: {
    help: "Available commands:\n  about     - Brief summary of my background\n  skills    - Key technologies I specialize in\n  projects  - High-level details of featured systems\n  contact   - How to reach me\n  clear     - Clean terminal window",
    about: "I'm Muhammad Kaleem, a machine learning and data science practitioner with a year of hands-on MERN stack development experience. I turn raw data into intelligent, decision-ready systems.",
    skills: "My technical arsenal includes:\n  - AI & Data Science: Python, Pandas, NumPy, Scikit-learn, EDA, Matplotlib/Seaborn\n  - Backend: Node.js/Express.js, MongoDB/Mongoose, MySQL\n  - Frontend: React.js, Next.js, JavaScript (ES6+), Tailwind CSS\n  - Tools: Kaggle, Google Colab, Git, GitHub, VS Code",
    projects: "Featured Projects:\n  - AG News Classification: NLP-based news categorization\n  - Cancer Detection: Logistic Regression diagnostic pipeline\n  - UK Accident Analysis: 1.2M+ record exploratory study\nType 'projects' on the page or check the Projects tab for full access.",
    contact: "You can reach me at:\n  - Email: [gujjarkaleem37@gmail.com]\n  - GitHub: https://github.com/kaleemgujjar07\n  - LinkedIn: https://www.linkedin.com/in/muhammadkaleem217/"
  } as Record<string, string>
};
