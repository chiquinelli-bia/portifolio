interface ProjectMedia {
  coverUrl: string;
  imageAlt: string;
}

interface ProjectLinks {
  liveUrl?: string;
  repoUrl: string;
}

export interface IProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: "personal-project" | "case-study";
  completed: boolean;
  order: number;
  tags: string[];
  media: ProjectMedia;
  links: ProjectLinks;
}
