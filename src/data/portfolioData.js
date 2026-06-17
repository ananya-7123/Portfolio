export const portfolioData = {
  hero: {
    name: "Ananya Bhui",
    title: "Final Year Computer Science Engineering Student",
    subheading: "Backend Developer | AI/ML Enthusiast | Building Intelligent Applications",
    summary: "Passionate Computer Science student focused on Backend Development, Artificial Intelligence, Cloud Technologies, and scalable software systems. Experienced in developing RAG applications, document intelligence systems, and AI-powered web applications.",
    socials: {
      github: "https://github.com/ananya-7123",
      linkedin: "https://www.linkedin.com/in/ananya-bhui/",
      email: "mailto:ananyabhui7123@gmail.com",
      emailText: "ananyabhui7123@gmail.com",
      phone: "+91 8389093834",
      instagram: "https://www.instagram.com/_._ana.nya_._?igsh=MXVzc3IyOGkxZ2N4Zg=="
    }
  },
  about: {
    stats: [
      { id: 1, label: "Final Year CSE Student", value: "2027" },
      { id: 2, label: "Major Projects", value: "4+" },
      { id: 3, label: "Internship", value: "1" },
      { id: 4, label: "DSA Problems Solved", value: "150+" }
    ]
  },
  skills: {
    programming: ["Java", "Python", "SQL", "JavaScript"],
    backend: ["Spring Boot", "FastAPI", "Flask"],
    ai: ["TensorFlow", "Scikit-learn", "NLP", "RAG", "OCR", "Large Language Models (LLMs)", "Prompt Engineering", "Retrieval-Augmented Generation (RAG)", "LangChain"],
    dataScience: ["Pandas", "NumPy", "Matplotlib", "Data Visualization", "Exploratory Data Analysis (EDA)"],
    databases: ["MySQL", "PostgreSQL", "Pinecone", "MongoDB", "SQLite"],
    tools: ["Git", "GitHub", "Docker", "Postman"],
    learning: ["Docker", "CI/CD", "Spring Boot", "RAG Systems", "Cloud Deployment"],
    cloud: ["Basic AWS", "Cloud Concepts"],
    softSkills: ["Content Writing", "Written Communication", "Creative Problem Solving", "Team Collaboration", "Time Management"],
    interests: ["Classical Singing", "Reading", "Creative Writing", "Listening to Music"]
  },
  experience: [
    {
      id: 1,
      company: "Prodevans Technologies",
      link: "https://www.prodevans.com/",
      role: "Software Developer Intern (Backend and Gen AI)",
      date: "2026 - Present",
      bgImage: "/prodevans-logo.jpg",
      paragraphs: [
        "My internship at Prodevans Technologies has been a transformative learning experience, allowing me to bridge the gap between academic concepts and real-world software engineering. Through hands-on work on enterprise applications, I have deepened my understanding of backend development, system architecture, and modern AI technologies while contributing to solutions used in Identity and Access Management (IAM) platforms.",
        "My work has involved building scalable backend services using Python, FastAPI, REST APIs, PostgreSQL, and Docker, while also exploring the integration of Large Language Models (LLMs) into enterprise workflows. I have gained practical exposure to Retrieval-Augmented Generation (RAG), vector databases, embeddings, semantic search, documentation ingestion pipelines, and AI-powered recommendation systems. Additionally, working on OCR-driven document verification and fraud detection solutions has strengthened my understanding of data extraction, validation, and intelligent automation.",
        "Beyond technical growth, the experience has helped me develop a professional mindset toward software development. Working within Agile teams has enhanced my ability to collaborate effectively, communicate technical ideas clearly, participate in design discussions, and adapt to evolving requirements. Regular interactions with mentors and team members have improved my problem-solving, analytical thinking, and teamwork skills, while encouraging continuous learning and ownership of projects."
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "VeriDoc",
      image: "/project-1.jpg",
      description: "AI Banking Fraud Detection Platform with advanced OCR and document intelligence.",
      tech: ["FastAPI", "PostgreSQL", "OCR", "LLM", "Python"],
      category: "AI/ML",
      github: "",
      live: "",
      features: ["OCR extraction", "Fraud detection", "Risk scoring", "Document intelligence"]
    },
    {
      id: 2,
      title: "FinWise",
      image: "/project-2.jpg",
      description: "AI Financial Copilot for expense tracking and categorization.",
      tech: ["Flask", "Machine Learning", "ChartJS"],
      category: "Web",
      github: "https://github.com/ananya-7123/FinWise-Expense-Tracker",
      live: "",
      features: ["Expense tracking", "AI categorization", "Financial insights"]
    },
    {
      id: 3,
      title: "PharmaTrace",
      image: "/project-3.jpg",
      description: "Counterfeit medicine detection with QR verification.",
      tech: ["Spring Boot", "Microservices", "Cloud"],
      category: "Backend",
      github: "https://github.com/ananya-7123/pharmaTrace",
      live: "",
      features: ["Counterfeit medicine detection", "QR verification", "Cloud-native architecture"]
    },
    {
      id: 4,
      title: "RAG Document Assistant",
      image: "/project-4.jpg",
      description: "Semantic search and QA system using vector databases.",
      tech: ["LangChain", "Pinecone", "FastAPI"],
      category: "RAG",
      github: "https://github.com/ananya-7123/rag-student-analytics",
      live: "",
      features: ["Semantic Search", "Context Retrieval", "Question Answering"]
    },
    {
      id: 5,
      title: "AgriSmart Advisor",
      image: "/project-5.jpg",
      description: "Multimodal Ensemble Framework for Crop Suitability and Disease Risk Assessment using ML, NLP, and CNN.",
      tech: ["Machine Learning", "NLP", "Deep Learning", "CNN"],
      category: "AI/ML",
      github: "https://github.com/ananya-7123/AgriSmart-Advisor",
      live: "",
      features: ["Crop suitability prediction", "Disease risk estimation", "Plant disease classification", "Agricultural Risk Index (ARI)"]
    },
    {
      id: 6,
      title: "HAR System — Human Activity Recognition",
      image: "/project-6.jpg",
      description: "A full-stack ML platform classifying 12 human physical activities from body-worn wearable sensor data.",
      tech: ["Python", "Spring Boot", "TensorFlow", "MySQL", "scikit-learn"],
      category: "AI/ML",
      github: "https://github.com/ananya-7123/Human-Activity-Recognition",
      live: "",
      features: ["Real-time prediction", "Interactive dashboard", "Persistent history", "5 ML Models"]
    }
  ],
  achievements: [
    { id: 1, text: "150+ DSA Problems Solved" },
    { id: 2, text: "Backend & AI Internship Experience" },
    { id: 3, text: "Developed Multiple AI/ML Projects" },
    { id: 4, text: "Deployed Cloud-Native Applications" }
  ],
  journey: [
    { year: "2024", event: "Started Web Development" },
    { year: "2025", event: "Built ML Projects" },
    { year: "2025", event: "Developed Full Stack Applications" },
    { year: "2026", event: "Started AI & RAG Systems" },
    { year: "2026", event: "Backend & AI Internship" },
    { year: "2027", event: "Seeking Software Engineering Roles" }
  ],
  certifications: [
    {
      id: 1,
      title: "Machine Learning Specialization",
      organization: "Coursera",
      date: "2025",
      link: "#"
    },
    {
      id: 2,
      title: "AWS Cloud Practitioner",
      organization: "Amazon Web Services",
      date: "2026",
      link: "#"
    }
  ],
  education: [
    {
      id: 1,
      school: "KIIT University, Bhubaneswar, INDIA",
      degree: "Bachelor of Technology Computer Science & Engineering",
      date: "Expected to complete in 2027",
      grade: ""
    },
    {
      id: 2,
      school: "Techno India group of public School.",
      degree: "Senior Secondary School Examination - SCIENCE",
      date: "Year Of Completion - 2022",
      grade: "Percentage Secured - 82%"
    },
    {
      id: 3,
      school: "Good Shepherd School",
      degree: "Secondary School Examination",
      date: "Year Of Completion - 2020",
      grade: "Percentage Secured - 94%"
    }
  ]
};
