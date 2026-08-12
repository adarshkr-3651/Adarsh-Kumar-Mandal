import { Project } from "@/types/portfolio";

export const PROJECTS: Project[] = [
  {
    id: "dosro-bazar",
    title: "Dosro Bazar",
    subtitle: "Second-hand Marketplace with Real-time Bidding & Hybrid AI Engine",
    description:
      "A feature-rich peer-to-peer marketplace platform empowering users to list, discover, buy, sell, and place real-time live bids on pre-owned items with automated recommendation algorithms.",
    category: "mern",
    featured: true,
    features: [
      "Dynamic Product Listing & Categorization",
      "Elastic Search & Multi-filter Navigation",
      "Real-time Bid Streaming via Socket.io",
      "Personalized Favorites & Watchlist Management",
      "Item Booking & Reservation System",
      "Secure Payment Gateway Integration",
      "Hybrid Recommendation Engine",
      "Comprehensive Admin Control Dashboard"
    ],
    technologies: [
      "MERN Stack",
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Socket.io",
      "Redis",
      "Firebase"
    ],
    highlight: {
      title: "Hybrid Recommendation Engine Architecture",
      items: [
        "TF-IDF Content Similarity matching for textual product titles & descriptions",
        "Feature-Based Filtering utilizing category tags, price tiers, and condition metrics",
        "Collaborative Filtering mapping user interaction history and saved preferences",
        "Popularity Fallback strategy guaranteeing cold-start user recommendation coverage"
      ]
    },
    githubUrl: "https://github.com/adarshkr-3651/dosro-bazar",
    liveUrl: "https://dosrobazar.demo.app"
  },
  {
    id: "nepse-attire",
    title: "Nepse Attire",
    subtitle: "Financial Education & Stock Analytics Platform for NEPSE",
    description:
      "An intuitive, educational fintech web application built to democratize stock market literacy, financial resource sharing, and analytical insights focused specifically on the Nepal Stock Exchange (NEPSE).",
    category: "mern",
    featured: true,
    features: [
      "Comprehensive NEPSE Market Education Curriculum",
      "Curated Financial Calculators & Stock Valuation Tools",
      "Real-time Stock Trends & Fundamental Analysis Insights",
      "Interactive Chart Visualizations for Portfolio Planning",
      "Tiered Future Subscription & Premium Content Model",
      "Admin Portal for Content & Market Updates"
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Recharts",
      "JWT Auth"
    ],
    highlight: {
      title: "Fintech Learning Architecture",
      items: [
        "Custom technical analysis visualization engine built with responsive charting",
        "Optimized MongoDB indexing for low-latency financial query serving",
        "Structured modular learning tracks for novice to active traders"
      ]
    },
    githubUrl: "https://github.com/adarshkr-3651/nepse-attire",
    liveUrl: "https://nepseattire.com"
  },
  {
    id: "ai-recommendation-system",
    title: "AI Recommendation System",
    subtitle: "Semantic Search & Vector-Based Recommendation Engine",
    description:
      "A high-performance machine learning recommendation engine designed to deliver hyper-personalized content and product recommendations using vector embeddings and similarity metrics.",
    category: "ai",
    featured: true,
    features: [
      "Natural Language Semantic Search Engine",
      "High-dimensional Vector Embedding Transformations",
      "Cosine Similarity & Nearest Neighbor Indexing",
      "Hybrid Scoring combining item metadata & user history",
      "Sub-100ms Inference Pipeline with Cache Layer"
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "TensorFlow",
      "Pandas",
      "NumPy",
      "Vector Embeddings",
      "FastAPI / Express"
    ],
    highlight: {
      title: "Algorithmic Foundation",
      items: [
        "Custom TF-IDF matrix vectorization with N-gram tokenization",
        "Dense embedding representations for semantic search query matching",
        "Modular recommendation scoring framework designed for seamless microservice integration"
      ]
    },
    githubUrl: "https://github.com/adarshkr-3651/ai-recommendation-engine",
    liveUrl: "https://ai-rec.demo.app"
  }
];
