import { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    iconName: "LayoutGrid",
    description: "Building responsive, highly accessible, and visually stunning web interfaces with modern frameworks.",
    skills: [
      { name: "React.js", level: "Advanced", popular: true },
      { name: "Next.js", level: "Advanced", popular: true },
      { name: "TypeScript", level: "Advanced", popular: true },
      { name: "JavaScript (ES6+)", level: "Advanced", popular: true },
      { name: "Tailwind CSS", level: "Advanced", popular: true },
      { name: "HTML5 & CSS3", level: "Advanced" },
      { name: "Redux Toolkit", level: "Proficient" }
    ]
  },
  {
    title: "Backend & Systems",
    iconName: "Server",
    description: "Designing high-throughput microservices, RESTful APIs, real-time WebSockets, and secure user auth flow.",
    skills: [
      { name: "Node.js", level: "Advanced", popular: true },
      { name: "Express.js", level: "Advanced", popular: true },
      { name: "MongoDB", level: "Advanced", popular: true },
      { name: "REST APIs", level: "Advanced", popular: true },
      { name: "Appwrite", level: "Proficient" },
      { name: "Authentication (JWT / OAuth)", level: "Advanced" },
      { name: "Socket.io", level: "Proficient", popular: true }
    ]
  },
  {
    title: "AI & Machine Learning",
    iconName: "BrainCircuit",
    description: "Developing predictive models, semantic vector search, NLP pipelines, and intelligent recommendation algorithms.",
    skills: [
      { name: "Python", level: "Advanced", popular: true },
      { name: "TensorFlow", level: "Proficient" },
      { name: "Keras", level: "Proficient" },
      { name: "Scikit-learn", level: "Advanced", popular: true },
      { name: "Pandas & NumPy", level: "Advanced", popular: true },
      { name: "Natural Language Processing (NLP)", level: "Proficient", popular: true },
      { name: "Recommendation Systems", level: "Advanced", popular: true },
      { name: "Vector Embeddings", level: "Proficient" },
      { name: "RAG Chatbots", level: "Proficient", popular: true }
    ]
  },
  {
    title: "Cloud & DevOps",
    iconName: "CloudLightning",
    description: "Containerizing applications, setting up automated CI/CD pipelines, and caching for performance scaling.",
    skills: [
      { name: "Git & GitHub", level: "Advanced", popular: true },
      { name: "CI/CD Pipelines", level: "Proficient" },
      { name: "Docker", level: "Proficient", popular: true },
      { name: "Cloud Architecture", level: "Proficient" },
      { name: "Redis Caching", level: "Proficient", popular: true },
      { name: "Firebase", level: "Proficient" }
    ]
  },
  {
    title: "Databases & Storage",
    iconName: "Database",
    description: "Optimizing relational, NoSQL, and vector storage engines for low-latency queries and analytical pipelines.",
    skills: [
      { name: "MongoDB Atlas", level: "Advanced", popular: true },
      { name: "MySQL", level: "Proficient" },
      { name: "Vector Database (Chroma / Pinecone)", level: "Proficient", popular: true }
    ]
  }
];
