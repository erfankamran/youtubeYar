export type ContentType = 
  | 'guide'      // راهنما
  | 'reference'  // مرجع
  | 'problem'    // حل مسئله
  | 'workflow'   // فرایند اجرایی
  | 'playbook'   // پلی‌بوک
  | 'checklist'  // چک‌لیست
  | 'template'   // قالب
  | 'glossary';  // واژه‌نامه

export type ContentLevel = 'beginner' | 'intermediate' | 'advanced';

export type MainCategory = 
  | 'start'      // شروع
  | 'build'      // ساخت
  | 'create'     // خلق
  | 'package'    // بسته‌بندی
  | 'publish'    // انتشار
  | 'measure'    // سنجش
  | 'grow'       // رشد
  | 'monetize'   // درآمد
  | 'solve'      // حل مسئله
  | 'reference'  // مرجع
  | 'resources'; // ابزارها

export interface CalloutItem {
  type: 'tip' | 'important' | 'warning' | 'strategy';
  title?: string;
  text: string;
}

export interface SectionBlock {
  id: string;
  title: string;
  content?: string; // Markdown or formatted text
  image?: {
    url: string;
    alt: string;
    caption?: string;
  };
  callout?: CalloutItem;
  bulletPoints?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface TechnicalMeta {
  typeLabel?: string;
  relatedItems?: string[];
  usedIn?: string[];
  nextAction?: string;
}

export interface DocArticle {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  heroImage?: {
    url: string;
    alt: string;
    caption?: string;
  };
  category: MainCategory;
  type: ContentType;
  level: ContentLevel;
  tags: string[];
  updatedAt: string;
  verifiedAt?: string;
  officialSource?: {
    name: string;
    url: string;
  };
  technicalMeta?: TechnicalMeta;
  persianConsiderations?: {
    title: string;
    points: string[];
  };
  sections: SectionBlock[];
  relatedPages: {
    title: string;
    slug: string;
    type: ContentType;
  }[];
}

export interface DecisionNode {
  id: string;
  question: string;
  description?: string;
  options: {
    label: string;
    sublabel?: string;
    nextNodeId?: string;
    isResult?: boolean;
    result?: {
      title: string;
      problemCode: string;
      diagnosis: string;
      actions: string[];
      recommendedDocSlug?: string;
      recommendedDocTitle?: string;
    };
  }[];
}

export interface DecisionTree {
  id: string;
  title: string;
  description: string;
  category: string;
  rootNodeId: string;
  nodes: Record<string, DecisionNode>;
}

export interface RoadmapStep {
  title: string;
  objective: string;
  actions: string[];
  milestones: string[];
  pitfalls: string[];
  docLink?: {
    slug: string;
    title: string;
  };
}

export interface Roadmap {
  id: string;
  title: string;
  targetAudience: string;
  summary: string;
  estimatedTimeline: string;
  steps: RoadmapStep[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  details?: string;
  isCritical?: boolean;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  description: string;
  category: string;
  items: ChecklistItem[];
}

export interface TemplateItem {
  id: string;
  title: string;
  description: string;
  format: string;
  category: string;
  content: string;
}

export interface GlossaryTerm {
  termFa: string;
  termEn: string;
  acronym?: string;
  category: string;
  definition: string;
  whyItMatters: string;
  relatedTerms: string[];
}
