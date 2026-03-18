export type Priority = "low" | "medium" | "high";
export type Status = "todo" | "in-progress" | "done";

export type Task ={
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
}