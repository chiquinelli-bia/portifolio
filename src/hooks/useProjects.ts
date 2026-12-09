import { useCallback, useEffect, useState } from "react";
import { IProject } from "../domain/entities/IProject";
import { FirestoreProjectRepository } from "../infra/application/firebaseProjectRepository";
import { GetProjectsUseCase } from "../domain/useCases/getProjectsUseCase";

const projectRepository = new FirestoreProjectRepository();
const getProjectsUseCase = new GetProjectsUseCase(projectRepository);

interface UseProjectsOptions {
  collectionName?: string;
  onSuccess?: (projects: IProject[]) => void;
  onError?: (errorMessage: string) => void;
}

export function useProjects(options?: UseProjectsOptions) {
  const { collectionName, onSuccess, onError } = options ?? {};

  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getProjectsUseCase.execute(collectionName);
      setProjects(data);
      onSuccess?.(data); // Gatilho pronto para toast de sucesso (ex: ao recarregar)
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Não foi possível carregar os projetos.";

      setError(message);
      onError?.(message); // Gatilho pronto para toast de erro
    } finally {
      setLoading(false);
    }
  }, [collectionName, onSuccess, onError]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return {
    projects,
    loading,
    error,
    refetch: fetchProjects, // Útil para um botão de "Tentar novamente" no toast ou na tela
  };
}
