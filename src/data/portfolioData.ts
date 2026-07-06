export interface Project {
  id: number;
  name: string;
  description: string;
  html_url: string;
  topics: string[];
  stargazers_count: number;
  updated_at: string;
  homepage?: string;
  image?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string[];
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  score?: string;
  details: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  link?: string;
}

export const portfolioData = {
  name: "PALLAPU MANIKANTASAI",
  title: "Full Stack Developer | Python Developer | AI Enthusiast",
  summary: "Passionate Full Stack Developer with expertise in Python, React, Node.js, JavaScript, MongoDB, and modern web technologies. I enjoy building scalable applications, solving real-world problems, and continuously learning new technologies.",
  email: "pallapumanikantasai@gmail.com",
  phone: "+91 7680950904",
  github: "https://github.com/pmanikantasai",
  linkedin: "https://www.linkedin.com/in/pallapu-manikantasai-817147337",
  
  experiences: [
    {
      role: "Full Stack & Python Developer Intern",
      company: "AI Innovation Labs",
      duration: "Jan 2025 - Present",
      description: [
        "Architecting robust RESTful API structures using Express.js, Node.js, and Python FastAPI for AI-powered analytical services.",
        "Refactoring responsive UI components in React + TypeScript with smooth micro-animations using Tailwind CSS and Framer Motion.",
        "Building semantic content indexing pipelines integrating Sentence Transformers with FAISS vector search systems."
      ],
      skills: ["React", "Python", "Node.js", "Express.js", "FAISS", "Tailwind CSS", "MongoDB"]
    },
    {
      role: "Python Backend Developer Intern",
      company: "TechSolutions Group",
      duration: "Jun 2024 - Dec 2024",
      description: [
        "Engineered automation scripts and web scrapers using Python BeautifulSoup and Selenium, improving data extraction rates by 35%.",
        "Configured relational database schemas in MySQL, implementing efficient indexing strategies and stored procedures to lower query response times.",
        "Created background job queues utilizing Celery and Redis to handle complex image processing tasks asynchronously."
      ],
      skills: ["Python", "MySQL", "Django", "Git", "REST APIs", "Postman", "Docker"]
    }
  ] as ExperienceItem[],

  education: [
    {
      degree: "Bachelor of Technology in Computer Science & Engineering",
      institution: "Jawaharlal Nehru Technological University",
      duration: "2021 - 2025",
      score: "CGPA: 8.2/10",
      details: "Specialized in Software Engineering, Advanced Database Systems, Python Development, and Artificial Intelligence foundations."
    },
    {
      degree: "Intermediate Education (MPC)",
      institution: "Narayana Junior College",
      duration: "2019 - 2021",
      score: "Percentage: 96%",
      details: "Completed core studies in Mathematics, Physics, and Chemistry."
    }
  ] as EducationItem[],

  certifications: [
    {
      title: "Python for Data Science and Machine Learning",
      issuer: "Udemy / Global Academy",
      date: "Sep 2024",
      link: "#"
    },
    {
      title: "Full Stack MERN Web Development",
      issuer: "FreeCodeCamp & TechLabs",
      date: "Jul 2024",
      link: "#"
    },
    {
      title: "OpenCV & Computer Vision Foundations",
      issuer: "DeepLearning.AI",
      date: "May 2024",
      link: "#"
    },
    {
      title: "Advanced Database Systems & MongoDB Developer",
      issuer: "MongoDB University",
      date: "Mar 2024",
      link: "#"
    }
  ] as CertificationItem[],

  // High-quality fallback/mock repositories for Pallapu Manikantasai
  fallbackProjects: [
    {
      id: 1,
      name: "AI-Semantic-Search",
      description: "An advanced vector-based semantic search engine leveraging Keras embeddings, Sentence-Transformers, and FAISS database for lightning-fast text and document similarity queries.",
      html_url: "https://github.com/pmanikantasai/AI-Semantic-Search",
      topics: ["python", "faiss", "keras", "nlp", "semantic-search", "api"],
      stargazers_count: 12,
      updated_at: "2026-06-15T10:30:00Z",
      homepage: "",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      id: 2,
      name: "MERN-Learning-Management-System",
      description: "A premium responsive e-learning platform using React, Redux, Node.js, Express, and MongoDB. Features dashboard analytics, video streaming, and complete secure course enrollment checkout.",
      html_url: "https://github.com/pmanikantasai/MERN-Learning-Management-System",
      topics: ["react", "nodejs", "mongodb", "express", "tailwind-css", "javascript"],
      stargazers_count: 8,
      updated_at: "2026-05-20T14:45:00Z",
      homepage: "",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      id: 3,
      name: "Computer-Vision-Video-Analytics",
      description: "Real-time edge computer vision pipeline built with Python and OpenCV. Features multi-object tracking, custom region detection overlays, and local stream distribution over WebSockets.",
      html_url: "https://github.com/pmanikantasai/Computer-Vision-Video-Analytics",
      topics: ["python", "opencv", "computer-vision", "websockets", "data-science"],
      stargazers_count: 15,
      updated_at: "2026-04-10T09:15:00Z",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      id: 4,
      name: "Smart-Expense-Tracker-API",
      description: "Intelligent personal ledger API engine utilizing Django, PostgreSQL, and basic neural classifications. Extracts expense categories directly from NLP invoice receipts and transaction notes.",
      html_url: "https://github.com/pmanikantasai/Smart-Expense-Tracker-API",
      topics: ["python", "django", "postgresql", "rest-api", "postman"],
      stargazers_count: 6,
      updated_at: "2026-02-18T16:00:00Z",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    }
  ] as Project[]
};
