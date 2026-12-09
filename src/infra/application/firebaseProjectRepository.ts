import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "./firebaseConfig";
import { IProject } from "../../domain/entities/IProject";
import { IProjectRepository } from "../../domain/repositories/IProjectRepository";

export class FirestoreProjectRepository implements IProjectRepository {
  private readonly defaultCollection = "projects";

  async getProjects(collectionName?: string): Promise<IProject[]> {
    const targetCollection = collectionName || this.defaultCollection;

    const projectsQuery = query(
      collection(db, targetCollection),
      orderBy("order", "asc"),
    );

    const querySnapshot = await getDocs(projectsQuery);

    return querySnapshot.docs.map((docSnap) => {
      const data = docSnap.data();

      return {
        id: docSnap.id ?? "",
        title: data.title ?? "Projeto sem título.",
        subtitle: data.subtitle ?? "Projeto sem subtítulo.",
        description: data.description ?? "Projeto sem descrição.",
        category: data.category ?? "personal-project",
        completed: Boolean(data.completed),
        order: Number(data.order ?? 0),
        tags: Array.isArray(data.tags) ? data.tags : [],
        media: {
          coverUrl:
            data.media?.coverUrl ||
            "https://placehold.co/300x160?text=Sem+Preview",
          imageAlt: data.media?.imageAlt ?? "Preview do projeto",
        },
        links: {
          liveUrl: data.links?.liveUrl ?? "",
          repoUrl: data.links?.repoUrl ?? "",
        },
      } satisfies IProject;
    });
    // filter(projects: IProject[], searchTerm: string, tags: string[]): IProject[] {
  }
}
