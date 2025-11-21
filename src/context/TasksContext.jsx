import { createContext, useState } from "react";

export const TasksContext = createContext();

export const TasksProvider = ({ children }) => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Initial Task" },
  ]);

  const addTask = (title) => setTasks([...tasks, { id: Date.now(), title }]);
  const removeTask = (id) => setTasks(tasks.filter(task => task.id !== id));
  const updateTasks = (newTasks) => setTasks(newTasks);

  return (
    <TasksContext.Provider value={{ tasks, addTask, removeTask, updateTasks }}>
      {children}
    </TasksContext.Provider>
  );
};
