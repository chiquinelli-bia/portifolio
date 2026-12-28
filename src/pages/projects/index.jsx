import { useId, useMemo, useState } from "react";
import { Search } from "@/components/search";
import styles from "./projetos.module.css";
import { CategoryFilter } from "@/components/categoryFilter";
import { SectionHeader } from "@/components/sectionHeader";
import { ProjectCard } from "@/components/projectCard";
import { useProjects } from "@/hooks/useProjects";
import { Button } from "@/components/button";

export const Projects = () => {
  const { projects, loading, error, refetch } = useProjects();
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  const trimmedSearch = search.trim();
  const searchInputId = useId();

  const availableCategories = useMemo(() => {
    const allTags = projects.flatMap((project) => project.tags);
    return [...new Set(allTags)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const term = trimmedSearch.toLowerCase();
    return projects.filter((project) => {
      const matchesSearch =
        !term ||
        project.title.toLowerCase().includes(term) ||
        project.subtitle.toLowerCase().includes(term) ||
        project.tags.some((tag) => tag.toLowerCase().includes(term));

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some((tag) => project.tags.includes(tag));

      return matchesSearch && matchesTags;
    });
  }, [projects, selectedTags, trimmedSearch]);

  const { personalProjects, caseStudies } = useMemo(
    () => ({
      personalProjects: filteredProjects.filter(
        (p) => p.category === "personal-project",
      ),
      caseStudies: filteredProjects.filter((p) => p.category === "case-study"),
    }),
    [filteredProjects],
  );

  const handleToggleTag = (tag) => {
    setSelectedTags((prevSelected) =>
      prevSelected.includes(tag)
        ? prevSelected.filter((item) => item !== tag)
        : [...prevSelected, tag],
    );
  };

  const handleClearTags = () => {
    setSelectedTags([]);
  };

  const handleClearAllFilters = () => {
    setSearch("");
    setSelectedTags([]);
  };

  const visibleCount = personalProjects.length + caseStudies.length;
  const hasAnyResults = visibleCount > 0;
  const statusMessage =
    !loading && !error
      ? visibleCount === 1
        ? "1 projeto encontrado"
        : `${visibleCount} projetos encontrados`
      : "";

  return (
    <section className={styles.container}>
      <Search id={searchInputId} value={search} onChange={setSearch} />
      <CategoryFilter
        categories={availableCategories}
        selectedCategories={selectedTags}
        onToggleCategory={handleToggleTag}
        onClearCategories={handleClearTags}
      />

      <output htmlFor={searchInputId} className="srOnly">
        {statusMessage}
      </output>

      {loading && <p>Carregando projetos...</p>}

      {!loading && error && (
        <div>
          <p>{error}</p>
          <Button type="button" onClick={refetch}>
            Tentar novamente
          </Button>
        </div>
      )}

      {!loading &&
        !error &&
        (hasAnyResults ? (
          <>
            {personalProjects.length > 0 && (
              <>
                <SectionHeader title="Projetos Pessoais." variant="lg" />
                <div className={styles.wrapperProjects}>
                  {personalProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      activeTags={selectedTags}
                      onTagClick={handleToggleTag}
                    />
                  ))}
                </div>
              </>
            )}

            {caseStudies.length > 0 && (
              <>
                <SectionHeader title="Casos de Estudos." variant="lg" />
                <div className={styles.wrapperProjects}>
                  {caseStudies.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      activeTags={selectedTags}
                      onTagClick={handleToggleTag}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className={styles.emptyState}>
            <p>
              Nenhum projeto encontrado
              {trimmedSearch ? ` para "${trimmedSearch}"` : ""} com os filtros
              selecionados.
            </p>
            <Button type="button" onClick={handleClearAllFilters}>
              Limpar busca e filtros
            </Button>
          </div>
        ))}
    </section>
  );
};
