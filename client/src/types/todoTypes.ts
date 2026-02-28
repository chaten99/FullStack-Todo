export type TodoStatus =
  | "pending"
  | "in-progress"
  | "completed"
  | "archived";

export type TodoPriority =
  | "low"
  | "medium"
  | "high"
  | "urgent";

export interface Subtask {
  title: string;
  isCompleted: boolean;
}

export interface Attachment {
  url: string;
  type: string;
}

export interface Todo {
  _id: string;
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  category?: string;
  dueDate?: string;
  completedAt?: string | null;
  reminder?: string;
  subtasks: Subtask[];
  attachments: Attachment[];
  createdAt: string;
  updatedAt: string;
}