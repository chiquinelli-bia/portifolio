import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "./firebaseConfig";
import {
  IProject,
  PROJECT_CATEGORIES,
  ProjectCategory,
} from "../../domain/entities/IProject";
import { IProjectRepository } from "../../domain/repositories/IProjectRepository";

export class FirestoreProjectRepository implements IProjectRepository {
  private readonly defaultCollection = "projects";

  private parseCategory(rawCategory: unknown): ProjectCategory {
    if (
      typeof rawCategory === "string" &&
      PROJECT_CATEGORIES.includes(rawCategory as ProjectCategory)
    ) {
      return rawCategory as ProjectCategory;
    }

    return "uncategorized";
  }

  async getProjects(collectionName?: string): Promise<IProject[]> {
    const targetCollection = collectionName || this.defaultCollection;

    const projectsQuery = query(
      collection(db, targetCollection),
      orderBy("order", "asc"),
    );

    const querySnapshot = await getDocs(projectsQuery);

    return querySnapshot.docs.map((docSnap) => {
      const data = docSnap.data();

      const normalizedTags = Array.isArray(data.tags)
        ? [
            ...new Set(
              data.tags
                .filter((tag): tag is string => typeof tag === "string")
                .map((tag) => tag.trim())
                .filter(Boolean),
            ),
          ]
        : [];
      return {
        id: docSnap.id ?? "",
        title: data.title?.trim() || "Projeto sem título.",
        subtitle: data.subtitle?.trim() || "Projeto sem subtítulo.",
        description: data.description?.trim() || "Projeto sem descrição.",
        category: this.parseCategory(data.category),
        completed: Boolean(data.completed),
        order: Number(data.order ?? 0),
        tags: normalizedTags,
        media: {
          coverUrl:
            data.media?.coverUrl?.trim() ||
            "https://placehold.co/300x160?text=Sem+Preview",
          imageAlt: data.media?.imageAlt?.trim() || "Preview do projeto",
        },
        links: {
          liveUrl: data.links?.liveUrl?.trim() ?? "",
          repoUrl: data.links?.repoUrl?.trim() ?? "",
        },
      } satisfies IProject;
    });
    // filter(projects: IProject[], searchTerm: string, tags: string[]): IProject[] {
  }
}
