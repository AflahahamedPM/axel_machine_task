import React from "react";
import styles from "../../styles/table.module.scss";
import useServices from "../../services/useServices";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";

const TeamTable = () => {
  const services = useServices();
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <TableHeader
          isAllSelected={
            services?.selectedIds.length === services?.tableData.length
          }
          onSelectAll={services?.toggleSelectAll}
        />

        <tbody>
          {services?.tableData.map((data) => (
            <TableRow
              key={data?._id}
              member={data}
              isSelected={services?.selectedIds.includes(data?._id)}
              onSelect={() => services?.toggleSelectRow(data?._id)}
              onStatusChange={services?.updateStatus}
              statusOptions={services?.statusOptions}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TeamTable;
