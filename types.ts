
export interface Source {
  title: string;
  url: string;
  domain: string;
  publish_date: string;
}

export interface Explainer {
  topic: string;
  summary: string;
}

export interface Brew {
  headline: string;
  bullets: string[];
  highlights: string[];
  sources: Source[];
  sentiment: 'positive' | 'neutral' | 'negative';
  tags: string[];
  explainers: Explainer[];
  truncated?: boolean;
}

export interface UserPreferences {
  topics: string[];
}
