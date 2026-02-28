import { Router } from "express";
import {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
  bulkUpdateStatus,
  getAnalytics,
} from "../controllers/todoController.js";
import protect from "../middlewares/authMiddleware.js";

const todoRoutes = Router();

todoRoutes.get("/", protect, getTodos);
todoRoutes.get("/analytics", protect, getAnalytics);
todoRoutes.post("/add", protect, createTodo);
todoRoutes.post("/bulk-update", protect, bulkUpdateStatus);
todoRoutes.put("/update/:id", protect, updateTodo);
todoRoutes.delete("/delete/:id", protect, deleteTodo);

export default todoRoutes;