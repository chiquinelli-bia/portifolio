import { useId, useState } from "react";
import styles from "./projectCard.module.css";
import { Heading } from "../heading";
import { ButtonLink } from "../button/buttonLink";
import { Tag } from "../tag";
import { PiInfo } from "react-icons/pi";
import { Button } from "../button";
import { IProject } from "../../domain/entities/IProject";
interface ProjectCardProps {
  project: IProject;
  activeTags?: string[];
  onTagClick?: (tag: string) => void;
}

export function ProjectCard({
  project,
  activeTags = [],
  onTagClick,
}: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();
  const subtitleId = useId();
  const toggleOpen = () => setIsOpen((prev) => !prev);

  const { title, subtitle, description, tags, media, links, completed } =
    project;
  const { coverUrl, imageAlt } = media;
  const { liveUrl, repoUrl } = links;

  const hasLiveUrl = Boolean(liveUrl && liveUrl !== "#");
  const hasRepoUrl = Boolean(repoUrl && repoUrl !== "#");
  const hasActions = hasLiveUrl || hasRepoUrl || !completed;
  return (
    <article className={`${styles.card} ${isOpen ? styles.isOpen : ""}`}>
      <div className={styles.folder}>
        <div className={styles.backFolderLayer} aria-hidden="true">
          <div className={styles.folderTabShape} />
          <div className={styles.folderBodyShape} />
        </div>

        <button
          type="button"
          className={styles.folderTab}
          aria-expanded={isOpen}
          aria-controls={contentId}
          aria-describedby={subtitleId}
          onClick={toggleOpen}
        >
          <Heading className={styles.title} as="h3" variant="md">
            {title}
            <PiInfo size={20} aria-hidden="true" />
          </Heading>
        </button>

        <div className={styles.folderBody} id={contentId}>
          <p className={styles.description}>{description}</p>
        </div>
      </div>

      <div className={styles.cover}>
        <div className={styles.frontCoverLayer} aria-hidden="true" />

        <div className={styles.coverContent}>
          <div className={styles.previewWrapper}>
            <img
              src={coverUrl}
              alt={imageAlt}
              className={styles.previewImage}
              loading="lazy"
            />
          </div>

          <div className={styles.details} inert={isOpen}>
            <p className={styles.subtitle} id={subtitleId}>
              {subtitle}
            </p>

            {hasActions && (
              <div className={styles.actions}>
                {hasLiveUrl && completed && (
                  <ButtonLink
                    path={liveUrl}
                    className="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Acessar
                  </ButtonLink>
                )}

                {!completed && (
                  <Button
                    className="secondary"
                    aria-label="Projeto em desenvolvimento, deploy indisponível no momento"
                    disabled
                  >
                    Em breve
                  </Button>
                )}

                {hasRepoUrl && (
                  <ButtonLink
                    path={repoUrl}
                    className="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Repositório
                  </ButtonLink>
                )}
              </div>
            )}

            {tags.length > 0 && (
              <ul className={styles.tags}>
                {tags.map((tag) => (
                  <li key={tag}>
                    <Tag
                      variant="secondary"
                      isActive={activeTags.includes(tag)}
                      onClick={() => onTagClick?.(tag)}
                    >
                      {tag}
                    </Tag>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
