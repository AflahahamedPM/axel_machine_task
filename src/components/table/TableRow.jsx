import StatusDropdown from "./StatusDropdown";
import styles from "../../styles/table.module.scss";
import { Delete, DeleteIcon, Edit, Edit2Icon, Trash2Icon } from "lucide-react";
import TeamsComponent from "./TeamsComponent";

const TableRow = ({
  member,
  isSelected,
  onSelect,
  onStatusChange,
  statusOptions,
}) => {
  return (
    <tr>
      <td>
        <input type="checkbox" checked={isSelected} onChange={onSelect} />
      </td>

      <td>
        <div className={styles.profile}>
          <img src={member?.profile} alt="profile-pic" />
          <div className={styles.details}>
            <h1>{member?.name}</h1>
            <h2>{member?.userName}</h2>
          </div>
        </div>
      </td>

      <td>
        <StatusDropdown
          statuses={member?.status}
          onChange={(status, oldStatus) =>
            onStatusChange(member?._id, status, oldStatus)
          }
          statusOptions={statusOptions}
        />
      </td>

      <td>{member?.role}</td>
      <td>{member?.email}</td>
      <td>
        <TeamsComponent teams={member?.teams}/>
        {/* {member?.teams.join(", ")}</td> */}
        </td>
      <td>
        <div className={styles.actions}>
          <Trash2Icon size={16} />
          <Edit2Icon size={16} />
        </div>
      </td>
    </tr>
  );
};

export default TableRow;
