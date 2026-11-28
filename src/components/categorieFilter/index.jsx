import { useId } from "react";
import { Tag } from "../tag";
import styles from "./categoryFilter.module.css";

export function CategoryFilter({
  categories = [],
  selectedCategories = [],
  onToggleCategory,
  onClearCategories,
  filterLabel = "Filtrar por:",
  allLabel = "Todos",
}) {
  const labelId = useId();
  const isAllSelected = selectedCategories.length === 0;
  const selectedSet = new Set(selectedCategories);

  return (
    <div
      className={styles.filterContainer}
      role="group"
      aria-labelledby={labelId}
    >
      <span id={labelId} className={styles.filterLabel}>
        {filterLabel}
      </span>

      <div className={styles.pillsList}>
        <Tag
          variant="pill"
          aria-pressed={isAllSelected}
          onClick={isAllSelected ? undefined : onClearCategories}
        >
          {allLabel}
        </Tag>

        {categories.map((category) => {
          const isSelected = selectedSet.has(category);

          return (
            <Tag
              key={category}
              variant="pill"
              aria-pressed={isSelected}
              onClick={() => onToggleCategory?.(category)}
            >
              {category}
            </Tag>
          );
        })}
      </div>
    </div>
  );
}
