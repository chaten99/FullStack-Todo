import Todo from "../models/Todo.js";
import sendResponse from "../utils/sendResponse.js";

export const createTodo = async (req, res) => {
  try {
    const todo = await Todo.create({ ...req.body, user: req.user._id });
    return sendResponse(res, 201, true, "Task created", { todo });
  } catch {
    return sendResponse(res, 500, false, "Internal server error");
  }
};

export const getTodos = async (req, res) => {
  try {
    const {
      status,
      priority,
      category,
      page = 1,
      limit = 10,
    } = req.query;

    const query = { user: req.user._id };

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (category) query.category = category;

    const skip = (Number(page) - 1) * Number(limit);

    const [todos, total] = await Promise.all([
      Todo.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Todo.countDocuments(query),
    ]);

    return sendResponse(res, 200, true, "Success", {
      todos,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch {
    return sendResponse(res, 500, false, "Internal server error");
  }
};

export const updateTodo = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (updateData.status === "completed") {
      updateData.completedAt = new Date();
    }

    if (updateData.status && updateData.status !== "completed") {
      updateData.completedAt = null;
    }

    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: updateData },
      { new: true }
    );

    if (!todo) return sendResponse(res, 404, false, "Task not found");

    return sendResponse(res, 200, true, "Updated", todo);
  } catch {
    return sendResponse(res, 500, false, "Internal server error");
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!todo) return sendResponse(res, 404, false, "Task not found");

    return sendResponse(res, 200, true, "Deleted");
  } catch {
    return sendResponse(res, 500, false, "Internal server error");
  }
};

export const bulkUpdateStatus = async (req, res) => {
  try {
    const { ids, status } = req.body;

    await Todo.updateMany(
      { _id: { $in: ids }, user: req.user._id },
      { $set: { status } }
    );

    return sendResponse(res, 200, true, "Bulk update successful");
  } catch {
    return sendResponse(res, 500, false, "Internal server error");
  }
};

export const getAnalytics = async (req, res) => {
  try {
    const stats = await Todo.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    return sendResponse(res, 200, true, "Analytics fetched", stats);
  } catch {
    return sendResponse(res, 500, false, "Internal server error");
  }
};