export const PROJECT_CATEGORIES = [
  "personal-project",
  "case-study",
  "academic",
  "freelance",
  "uncategorized",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
interface ProjectMedia {
  coverUrl: string;
  imageAlt: string;
}

interface ProjectLinks {
  liveUrl?: string | "https://placehold.co/300x160?text=Sem+Preview";
  repoUrl: string;
}

export interface IProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  completed: boolean;
  order: number;
  tags: string[];
  media: ProjectMedia;
  links: ProjectLinks;
}
