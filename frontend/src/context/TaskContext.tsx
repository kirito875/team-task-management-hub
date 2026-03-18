import { createContext, useContext, useReducer } from "react";
import { taskReducer } from "./task.reducer.ts";
import type{ Task } from "../types/task.types";

const TaskContext = createContext<any>(null);

export const TaskProvider = ({ children }) => {
  const [tasks, dispatch] = useReducer(taskReducer, []);

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => useContext(TaskContext);