import styles from "./tag.module.css";

export const Tag = ({
  variant = "primary",
  className = "",
  type = "button",
  children,
  ...props
}) => {
  const variantClass = styles[variant] || "";
  const combinedClasses = [styles.tag, variantClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={combinedClasses} type={type} {...props}>
      {children}
    </button>
  );
};
