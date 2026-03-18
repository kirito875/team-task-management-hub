import type { Task } from "../types/task.types";

export type Action = { type: "SET_TASKS"; payload: Task[] };

export const taskReducer = (state: Task[], action: Action) => {
  switch (action.type) {
    case "SET_TASKS":
      return action.payload;
    default:
      return state;
  }
};
