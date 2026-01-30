import React from "react";
import styles from "../../styles/actions.module.scss";
import SearchInput from "./SearchInput";
import FilterButton from "./FilterButton";
import SortButton from "./SortButton";
import ImportButton from "./ImportButton";
import ExportButton from "./ExportButton";

const ActionsComponent = () => {
  return (
    <div className={styles.actionsBar}>
      <SearchInput />

      <div className={styles.rightActions}>
        <FilterButton />
        <SortButton />
        <ImportButton />
        <ExportButton />
      </div>
    </div>
  );
};

export default ActionsComponent;
