import { Download } from "lucide-react";
import styles from "../../styles/actions.module.scss";

const ExportButton = () => {
  return (
    <button className={styles.actionBtn}>
      <Download size={16} />
      Export
    </button>
  );
};

export default ExportButton;
