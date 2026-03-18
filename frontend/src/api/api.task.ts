import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000"
});

export const getTasks = (search = "") =>
  api.get(`/tasks?search=${search}`);

export const createTask = (data: any) =>
  api.post("/tasks", data);

export const deleteTask = (id: string) =>
  api.delete(`/tasks/${id}`, {
    headers: {
      "x-delete-auth": "admin-secret"
    }
  });