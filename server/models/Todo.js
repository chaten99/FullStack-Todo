import { Schema, model } from "mongoose";

const todoSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed", "archived"],
      default: "pending",
      index: true,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    category: { type: String, default: "others" },
    dueDate: { type: Date },
    completedAt: { type: Date },
    subtasks: [
      {
        title: { type: String, trim: true },
        isCompleted: { type: Boolean, default: false },
      },
    ],
    attachments: [
      {
        url: String,
        type: String,
      },
    ],
    isRecurring: { type: Boolean, default: false },
    reminder: { type: Date },
  },
  { timestamps: true }
);

todoSchema.index({ user: 1, createdAt: -1 });
todoSchema.index({ user: 1, status: 1, dueDate: 1 });

const Todo = model("Todo", todoSchema);
export default Todo;