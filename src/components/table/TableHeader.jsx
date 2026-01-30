import React from "react";

const TableHeader = ({ isAllSelected, onSelectAll }) => {
  return (
    <thead>
      <tr>
        <th>
          <input
            type="checkbox"
            checked={isAllSelected}
            onChange={onSelectAll}
          />
        </th>
        <th>Name</th>
        <th>Status</th>
        <th>Role</th>
        <th>Email</th>
        <th>Teams</th>
        <th></th>
      </tr>
    </thead>
  );
};

export default TableHeader;
