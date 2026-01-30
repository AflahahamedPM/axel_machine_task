import { ArrowUpDown } from "lucide-react";
import styles from "../../styles/actions.module.scss";


const SortButton = () => {
  return (
    <button className={styles.actionBtn}>
      <ArrowUpDown size={16} />
      Sort
    </button>
  );
};

export default SortButton;
