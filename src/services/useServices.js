import React, { useState } from "react";
import { userData } from "../utils/userData";

const useServices = () => {
  const [tableData, setTableData] = useState(userData);
  const [selectedIds, setSelectedIds] = useState([]);

  const statusOptions = [
    {
      label: "Active",
      value: "active",
      color: "#17B26A",
    },
    {
      label: "Inactive",
      value: "inActive",
      color: "#FF9500",
    },
    {
      label: "On Leave",
      value: "onLeave",
      color: "#FF3B30",
    },
    {
      label: "Terminated",
      value: "terminated",
      color: "#FF3B30",
    },
    {
      label: "Away",
      value: "away",
      color: "#FFCC00",
    },
    {
      label: "Busy",
      value: "busy",
      color: "#007AFF",
    },
    {
      label: "Do Not Disturb",
      value: "doNotDisturb",
      color: "#FF2D55",
    },
  ];

  const toggleSelectAll = () => {
    setSelectedIds(
      selectedIds.length === tableData.length
        ? []
        : tableData.map((m) => m?._id),
    );
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev?.filter((_id) => _id !== id) : [...prev, id],
    );
  };

  const updateStatus = (id, newStatus, oldStatus) => {
    setTableData((prev) =>
      prev?.map((user) => {
        if (user?._id !== id) return user;

        return {
          ...user,
          status: user?.status.map((s) => (s === oldStatus ? newStatus : s)),
        };
      }),
    );
  };

  return {
    tableData,
    setTableData,
    selectedIds,
    updateStatus,
    toggleSelectAll,
    toggleSelectRow,
    statusOptions,
  };
};

export default useServices;
