import { Upload } from "lucide-react";
import styles from "../../styles/actions.module.scss";

const ImportButton = () => {
  return (
    <button className={styles.actionBtn}>
      <Upload size={16} />
      Import
    </button>
  );
};

export default ImportButton;
