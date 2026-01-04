export interface Topic {
  slug: string;
  title: string;
  description: string;
  category: TopicCategory;
  icon?: string;
  content: TopicContent;
  relatedTopics?: string[];
  order?: number;
}

export interface TopicContent {
  summary: string;
  problem: string;
  solution: string;
  sections: ContentSection[];
  callToAction?: CallToAction;
}

export interface ContentSection {
  id: string;
  title: string;
  content: string;
  subsections?: ContentSection[];
}

export interface CallToAction {
  title: string;
  description: string;
  actions: Action[];
}

export interface Action {
  label: string;
  url?: string;
  type: 'link' | 'internal' | 'email';
}

export type TopicCategory =
  | 'governance'
  | 'economy'
  | 'environment'
  | 'technology'
  | 'education'
  | 'healthcare'
  | 'housing'
  | 'justice';

export interface CategoryInfo {
  name: string;
  description: string;
  color: string;
}

export const CATEGORIES: Record<TopicCategory, CategoryInfo> = {
  governance: {
    name: 'Governance & Democracy',
    description: 'Reforming political systems for better representation',
    color: 'blue',
  },
  economy: {
    name: 'Economic Reform',
    description: 'Building a fairer, more sustainable economy',
    color: 'green',
  },
  environment: {
    name: 'Environment & Climate',
    description: 'Protecting our planet for future generations',
    color: 'emerald',
  },
  technology: {
    name: 'Technology & Privacy',
    description: 'Ensuring technology serves humanity',
    color: 'purple',
  },
  education: {
    name: 'Education',
    description: 'Accessible, quality education for all',
    color: 'yellow',
  },
  healthcare: {
    name: 'Healthcare',
    description: 'Universal access to quality healthcare',
    color: 'red',
  },
  housing: {
    name: 'Housing',
    description: 'Affordable housing as a right',
    color: 'orange',
  },
  justice: {
    name: 'Justice & Equity',
    description: 'A fair and equitable society for everyone',
    color: 'indigo',
  },
};
