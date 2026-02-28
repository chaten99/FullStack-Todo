import { create } from "zustand";
import { apiClient } from "../api/apiClient";
import type { Todo } from "../types/todoTypes";

interface TodoState {
  todos: Todo[];
  analytics: Record<string, number>;
  loading: boolean;
  page: number;
  pages: number;
  fetchTodos: (opts?: { page?: number }) => Promise<void>;
  addTodo: (data: Partial<Todo>) => Promise<void>;
  updateTodo: (id: string, data: Partial<Todo>) => Promise<void>;
  toggleTodo: (id: string, next: boolean) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  bulkUpdate: (ids: string[], status: string) => Promise<void>;
  fetchAnalytics: () => Promise<void>;
}

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  analytics: {},
  loading: false,
  page: 1,
  pages: 1,

  fetchTodos: async (opts) => {
    const nextPage = opts?.page ?? get().page;
    set({ loading: true });

    const res = await apiClient.get("/todo", {
      params: { page: nextPage },
    });

    set({
      todos: res.data.data.todos,
      page: res.data.data.pagination.page,
      pages: res.data.data.pagination.pages,
      loading: false,
    });
  },

  addTodo: async (data) => {
    const res = await apiClient.post("/todo/add", data);

    const todo = res?.data?.data?.todo;

    if (!todo) {
      throw new Error("Invalid todo response");
    }

    set((state) => ({
      todos: [todo, ...state.todos],
    }));
  },
  updateTodo: async (id, data) => {
    const res = await apiClient.put(`/todo/update/${id}`, data);
    set((state) => ({
      todos: state.todos.map((t) => (t._id === id ? res.data.data : t)),
    }));
  },

  toggleTodo: async (id, next) => {
    const status = next ? "completed" : "pending";
    const res = await apiClient.put(`/todo/update/${id}`, { status });

    set((state) => ({
      todos: state.todos.map((t) => (t._id === id ? res.data.data : t)),
    }));
  },

  deleteTodo: async (id) => {
    await apiClient.delete(`/todo/delete/${id}`);
    set((state) => ({
      todos: state.todos.filter((t) => t._id !== id),
    }));
  },

  bulkUpdate: async (ids, status) => {
    await apiClient.post("/todo/bulk-update", { ids, status });
    await get().fetchTodos();
  },

  fetchAnalytics: async () => {
    const res = await apiClient.get("/todo/analytics");
    const map: Record<string, number> = {};
    for (const item of res.data.data) map[item._id] = item.count;
    set({ analytics: map });
  },
}));
