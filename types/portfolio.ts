export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'mern' | 'ai' | 'cloud' | 'all';
  image?: string;
  features: string[];
  technologies: string[];
  highlight?: {
    title: string;
    items: string[];
  };
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level?: 'Advanced' | 'Proficient' | 'Exploring';
    icon?: string;
    popular?: boolean;
  }[];
}

export interface JourneyMilestone {
  year: string;
  title: string;
  subtitle?: string;
  location?: string;
  description: string[];
  isFuture?: boolean;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}

export interface AIResearchTopic {
  category: string;
  icon: string;
  description: string;
  items: string[];
}
