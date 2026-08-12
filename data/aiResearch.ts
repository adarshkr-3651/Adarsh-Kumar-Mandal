import { AIResearchTopic } from "@/types/portfolio";

export const AI_RESEARCH_TOPICS: AIResearchTopic[] = [
  {
    category: "Machine Learning",
    icon: "Brain",
    description: "Building mathematical models for predictive intelligence, pattern recognition, and decision boundaries.",
    items: [
      "Supervised & Unsupervised Classification Models",
      "Deep Learning & Multi-Layer Neural Networks",
      "Feature Engineering & Hyperparameter Optimization",
      "Supervised Ensemble Methods (Random Forest, XGBoost)"
    ]
  },
  {
    category: "Natural Language Processing (NLP)",
    icon: "MessageSquareCode",
    description: "Transforming unstructured human text into computational representations for semantic search and understanding.",
    items: [
      "Text Processing, Tokenization & N-gram Extraction",
      "TF-IDF Vectorization & Term Weighting",
      "Sentiment Analysis & Text Classification",
      "Dense Vector Embeddings & Semantic Search Pipelines"
    ]
  },
  {
    category: "Computer Vision",
    icon: "Eye",
    description: "Extracting high-level spatial feature maps from digital images for visual recognition tasks.",
    items: [
      "Convolutional Neural Networks (CNN) Architecture",
      "Transfer Learning with Pre-trained Encoders",
      "Image Classification & Feature Extraction",
      "Object Detection & Visual Data Preprocessing"
    ]
  }
];
