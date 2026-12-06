import styles from "./sectionHeader.module.css";
import { Heading } from "@/components/heading";
import Ornament from "@/components/ornament";

export const SectionHeader = ({ title, brand = "blue", variant = "xl" }) => {
  return (
    <div className={styles.container} data-variant={variant}>
      <Heading as="h2" variant={variant} data-brand={brand}>
        {title}
      </Heading>
      <Ornament brand={brand} />
    </div>
  );
};
