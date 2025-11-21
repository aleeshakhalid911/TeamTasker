import React, { useState } from "react";

export default function Teams({ darkMode }) {
  const [teams, setTeams] = useState([]);
  const [newTeamName, setNewTeamName] = useState("");
  const [newMemberName, setNewMemberName] = useState("");
  const [selectedTeamIndex, setSelectedTeamIndex] = useState(null);

  // Add a new team
  const handleAddTeam = () => {
    if (newTeamName.trim() !== "") {
      setTeams([...teams, { name: newTeamName.trim(), members: [] }]);
      setNewTeamName("");
      setSelectedTeamIndex(teams.length); // Select the new team
    }
  };

  // Add a new member to the selected team
  const handleAddMember = () => {
    if (selectedTeamIndex !== null && newMemberName.trim() !== "") {
      const updatedTeams = [...teams];
      updatedTeams[selectedTeamIndex].members.push(newMemberName.trim());
      setTeams(updatedTeams);
      setNewMemberName("");
    }
  };

  // Delete a member from a team
  const handleDeleteMember = (teamIndex, memberIndex) => {
    const updatedTeams = [...teams];
    updatedTeams[teamIndex].members.splice(memberIndex, 1);
    setTeams(updatedTeams);
  };

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#121212" : "#f9f9f9",
        color: darkMode ? "#fff" : "#000",
        padding: "20px",
        minHeight: "80vh",
      }}
    >
      <h1>Teams</h1>
      <p>Create teams and add members below:</p>

      {/* Add Team Section */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={newTeamName}
          onChange={(e) => setNewTeamName(e.target.value)}
          placeholder="Enter team name"
          style={{
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            marginRight: "10px",
            width: "200px",
          }}
        />
        <button
          onClick={handleAddTeam}
          style={{
            padding: "8px 12px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: darkMode ? "#1e88e5" : "#007bff",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Add Team
        </button>
      </div>

      {/* Teams List */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {teams.map((team, teamIndex) => (
          <div
            key={teamIndex}
            style={{
              backgroundColor: darkMode ? "#1e1e1e" : "#e0e0e0",
              padding: "15px",
              borderRadius: "8px",
              minWidth: "200px",
            }}
          >
            <h3>{team.name}</h3>

            {/* Members List */}
            <ul style={{ listStyleType: "none", padding: 0 }}>
              {team.members.map((member, memberIndex) => (
                <li
                  key={memberIndex}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "6px",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    backgroundColor: darkMode ? "#2c2c2c" : "#d0d0d0",
                  }}
                >
                  {member}
                  <button
                    onClick={() => handleDeleteMember(teamIndex, memberIndex)}
                    style={{
                      padding: "2px 6px",
                      borderRadius: "4px",
                      border: "none",
                      backgroundColor: "#ff4d4f",
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>

            {/* Add Member to this Team */}
            <div>
              <input
                type="text"
                value={selectedTeamIndex === teamIndex ? newMemberName : ""}
                onChange={(e) => {
                  setSelectedTeamIndex(teamIndex);
                  setNewMemberName(e.target.value);
                }}
                placeholder="Add member"
                style={{
                  padding: "6px",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                  width: "100%",
                  marginBottom: "6px",
                }}
              />
              <button
                onClick={handleAddMember}
                style={{
                  padding: "6px 10px",
                  borderRadius: "4px",
                  border: "none",
                  backgroundColor: darkMode ? "#1e88e5" : "#007bff",
                  color: "#fff",
                  width: "100%",
                  cursor: "pointer",
                }}
              >
                Add Member
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
