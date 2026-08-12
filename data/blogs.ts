import { BlogArticle } from "@/types/portfolio";

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "hybrid-recommendation-engine-mern",
    title: "Architecting a Hybrid Recommendation Engine with MERN & Redis",
    excerpt: "A deep dive into combining TF-IDF content similarity with collaborative filtering and Redis caching to achieve low-latency product recommendations.",
    category: "AI Engineering",
    date: "August 2026",
    readTime: "6 min read",
    tags: ["MERN", "AI", "TF-IDF", "Redis", "Machine Learning"],
    content: `
### Introduction

When building **Dosro Bazar**, a second-hand marketplace, one of the key engineering challenges was serving hyper-relevant item recommendations to users without suffering from cold-start bottlenecks.

### The Hybrid Strategy

To solve this, we implemented a three-tier hybrid recommendation pipeline:

1. **TF-IDF Content Similarity**: Converting item titles, categories, and descriptions into N-gram term matrices. When a user views an item, the top 5 nearest vector neighbors are calculated instantly.
2. **Collaborative Filtering**: Mapping user interactions (likes, bids, views) to score item affinity based on similar user behavior.
3. **Popularity Fallback**: Serving trending and highly-active listings to newly registered users with zero previous interaction history.

\`\`\`javascript
// Simplified TF-IDF Cosine Similarity Calculation
function calculateCosineSimilarity(vecA, vecB) {
  const dotProduct = vecA.reduce((sum, val, i) => sum + val * (vecB[i] || 0), 0);
  const magA = Math.sqrt(vecA.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(vecB.reduce((sum, val) => sum + val * val, 0));
  return magA && magB ? dotProduct / (magA * magB) : 0;
}
\`\`\`

### Caching with Redis

Computing vector similarities on every request can strain system resources under high traffic. We integrated a Redis cache layer storing recommendations with a 1-hour sliding TTL, reducing query response times from **340ms to under 18ms**.
`
  },
  {
    id: "nepse-tech-fintech-analytics",
    title: "Building Modern Tech Solutions for the Nepal Stock Exchange (NEPSE)",
    excerpt: "Exploring technical strategies for parsing financial data, rendering dynamic charts, and delivering financial education to active retail investors.",
    category: "NEPSE Technology",
    date: "July 2026",
    readTime: "5 min read",
    tags: ["FinTech", "NEPSE", "React", "Data Analytics", "Full Stack"],
    content: `
### Background

Financial markets in emerging economies like Nepal are rapidly modernizing. With **Nepse Attire**, the objective was to bridge the literacy gap by providing intuitive financial resources, portfolio analytics, and stock educational tracks.

### Key Technical Challenges

- **Data Normalization**: Structuring fluctuating stock metrics into clean MongoDB schemas.
- **Responsive Charting**: Rendering thousands of historical price points smoothly on mobile viewports using optimized SVG chart components.
- **Security & Authorization**: Providing secure access control for future premium content tiers using JWT refresh tokens and role-based permissions.
`
  },
  {
    id: "scalable-distributed-cloud-systems",
    title: "Designing High-Throughput Cloud Microservices with Docker",
    excerpt: "Insights and takeaways from building scalable, containerized distributed systems with automated CI/CD and Redis messaging.",
    category: "Cloud Computing",
    date: "June 2026",
    readTime: "7 min read",
    tags: ["Cloud", "Docker", "Distributed Systems", "CI/CD", "Node.js"],
    content: `
### Why Distributed Architecture?

Monolithic systems can struggle to scale under localized high-concurrency spikes. Separating concerns into containerized microservices allows independent auto-scaling and resilience against single points of failure.

### Core Architecture Components

1. **Docker Containerization**: Packaging Node.js services with minimal alpine baselines.
2. **Redis Pub/Sub**: Async event dispatching across background workers.
3. **Automated CI/CD**: Running automated regression tests and linting on GitHub Actions prior to production deployment.
`
  },
  {
    id: "vector-embeddings-and-rag-chatbots",
    title: "Demystifying Vector Embeddings & RAG Architectures",
    excerpt: "An practical guide to semantic search, text vectorization, and Retrieval-Augmented Generation for modern AI applications.",
    category: "Machine Learning Experiments",
    date: "May 2026",
    readTime: "8 min read",
    tags: ["Python", "NLP", "Embeddings", "RAG", "Vector DB"],
    content: `
### What are Vector Embeddings?

Vector embeddings represent high-dimensional numerical representations of text where words or phrases with similar semantic meanings are placed closely together in vector space.

### Building RAG Pipelines

Retrieval-Augmented Generation (RAG) combines dense vector search with generative language models, allowing LLMs to answer questions grounded in specific external knowledge bases.
`
  }
];
