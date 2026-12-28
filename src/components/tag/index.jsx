import styles from "./tag.module.css";

export const Tag = ({
  variant = "primary",
  isActive = undefined,
  className = "",
  type = "button",
  children,
  ...props
}) => {
  const variantClass = styles[variant] || "";
  const activeClass = isActive ? styles.active : "";

  const combinedClasses = [styles.tag, variantClass, activeClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      aria-pressed={typeof isActive === "boolean" ? isActive : undefined}
      className={combinedClasses}
      {...props}
    >
      {children}
    </button>
  );
};
