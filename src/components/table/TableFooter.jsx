import React from "react";
import styles from "../../styles/table.module.scss";

const TableFooter = () => {
  return (
    <div className={styles.footer}>
      {/* Left */}
      <button className={styles.navBtn}>← Previous</button>

      {/* Center */}
      <div className={styles.pages}>
        <button className={`${styles.page} ${styles.active}`}>1</button>
        <button className={styles.page}>2</button>
        <button className={styles.page}>3</button>
        <span className={styles.dots}>…</span>
        <button className={styles.page}>8</button>
        <button className={styles.page}>9</button>
        <button className={styles.page}>10</button>
      </div>

      {/* Right */}
      <button className={styles.navBtn}>Next →</button>
    </div>
  );
};

export default TableFooter;
