import { createContext, useState } from "react";

export const TeamsContext = createContext();

export const TeamsProvider = ({ children }) => {
  const [teams, setTeams] = useState([{ id: 1, name: "Team Alpha" }]);
  const addTeam = (name) => setTeams([...teams, { id: Date.now(), name }]);

  return (
    <TeamsContext.Provider value={{ teams, addTeam }}>
      {children}
    </TeamsContext.Provider>
  );
};
