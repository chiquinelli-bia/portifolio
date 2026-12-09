import { IProject } from "../entities/IProject";

export interface IProjectRepository {
  getProjects(collectionName?: string): Promise<IProject[]>;
  // filter(projects: IProject[], searchTerm: string, tags: string[]): IProject[];
}
