import { IProject } from "../entities/IProject";
import { IProjectRepository } from "../repositories/IProjectRepository";

export class GetProjectsUseCase {
  constructor(private readonly projectRepository: IProjectRepository) {}

  async execute(collectionName?: string): Promise<IProject[]> {
    const projects = await this.projectRepository.getProjects(collectionName);

    // return projects.filter((project) => project.completed);

    return projects;
  }
}
