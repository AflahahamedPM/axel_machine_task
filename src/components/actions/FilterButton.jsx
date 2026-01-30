import { Filter } from "lucide-react";
import styles from "../../styles/actions.module.scss";

const FilterButton = () => {
  return (
    <button className={styles.actionBtn}>
      <Filter size={16} />
      Filter
    </button>
  );
};

export default FilterButton;
