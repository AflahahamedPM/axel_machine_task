import React from "react";
import styles from "../../styles/table.module.scss";

const TEAM_COLORS = [
  { bg: "#F9F5FF", text: "#6941C6", border:"#E9D7FE" }, 
  { bg: "#EFF8FF", text: "#175CD3", border:"#B2DDFF" }, 
  { bg: "#EEF4FF", text: "#3538CD", border:"#C7D7FE" }, 
];

const TeamsComponent = ({ teams = [] }) => {
  return (
    <div className={styles.teamsContainer}>
      {teams.map((team, index) => {
        const color = TEAM_COLORS[index]

        return (
          <span
            key={index}
            className={styles.teamData}
            style={{
              backgroundColor: color?.bg,
              color: color?.text,
              border:`2px solid ${color?.border}`
            }}
          >
            {team}
          </span>
        );
      })}

      <span className={styles.moreTeams}>+4</span>
    </div>
  );
};

export default TeamsComponent;
