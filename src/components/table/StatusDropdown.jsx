import { useEffect, useRef, useState } from "react";
import styles from "../../styles/table.module.scss";

const StatusDropdown = ({ statuses, onChange, statusOptions }) => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState("bottom");

  const containerRef = useRef(null);
  const activeStatusRef = useRef(null);

  const getStatusData = (value) => statusOptions.find((s) => s.value === value);

  const openDropdownForStatus = (statusValue) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    setPosition(window.innerHeight - rect.bottom < 200 ? "top" : "bottom");

    activeStatusRef.current = statusValue;
    setOpen(true);
  };

  const closeDropdown = () => {
    setOpen(false);
    activeStatusRef.current = null;
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", closeDropdown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", closeDropdown);
    };
  }, []);

  return (
    <div className={styles.statusWrapper} ref={containerRef}>
      {statuses?.map((status) => {
        const data = getStatusData(status);
        if (!data) return null;

        return (
          <button
            key={status}
            className={styles.statusBtn}
            onClick={() => openDropdownForStatus(status)}
          >
            <span
              className={styles.dot}
              style={{ backgroundColor: data.color }}
            />
            {data?.label}
          </button>
        );
      })}

      {open && (
        <div className={`${styles.dropdown} ${styles[position]}`}>
          <span className={`${styles.arrow} ${styles[position]}`} />

          {statusOptions.map((status) => (
            <div
              key={status.value}
              className={styles.statusOption}
              onClick={() => {
                onChange(status?.value, activeStatusRef.current);
                closeDropdown();
              }}
            >
              <span
                className={styles.dot}
                style={{ backgroundColor: status.color }}
              />
              {status?.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StatusDropdown;
