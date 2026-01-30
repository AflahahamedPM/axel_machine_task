import { Search } from "lucide-react";
import styles from "../../styles/actions.module.scss";


const SearchInput = () => {
  return (
    <div className={styles.search}>
      <Search size={16} />
      <input type="text" placeholder="Search..." />
    </div>
  );
};

export default SearchInput;
