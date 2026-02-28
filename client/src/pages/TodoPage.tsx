import { useEffect, useMemo, useState } from "react";
import { useTodoStore } from "../store/todoStore";
import Navbar from "../components/Navbar";
import {
  Plus,
  Trash2,
  CheckCircle,
  Circle,
  Loader2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  X,
  Search,
  Filter,
} from "lucide-react";
import toast from "react-hot-toast";
import type { Todo } from "../types/todoTypes";

const priorityStyles: Record<string, string> = {
  low: "bg-emerald-50 text-emerald-700 border-emerald-200",
  medium: "bg-amber-50 text-amber-700 border-amber-200",
  high: "bg-rose-50 text-rose-700 border-rose-200",
  urgent: "bg-purple-50 text-purple-700 border-purple-200",
};

const TodoPage = () => {
  const {
    todos,
    fetchTodos,
    loading,
    addTodo,
    toggleTodo,
    deleteTodo,
    page,
    pages,
    bulkUpdate,
  } = useTodoStore();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [query, setQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const filteredTodos = useMemo(() => {
    return todos.filter((t) => {
      const q =
        t.title.toLowerCase().includes(query.toLowerCase()) ||
        (t.description || "").toLowerCase().includes(query.toLowerCase());

      const p = priorityFilter === "all" || t.priority === priorityFilter;

      const s =
        statusFilter === "all" ||
        (statusFilter === "completed" && t.status === "completed") ||
        (statusFilter === "pending" && t.status !== "completed");

      return q && p && s;
    });
  }, [todos, query, priorityFilter, statusFilter]);

  const stats = useMemo(() => {
    const base = {
      pending: 0,
      completed: 0,
      inProgress: 0,
      archived: 0,
    };

    for (const t of filteredTodos) {
      if (t.status === "completed") base.completed++;
      else if (t.status === "in-progress") base.inProgress++;
      else if (t.status === "archived") base.archived++;
      else base.pending++;
    }

    return base;
  }, [filteredTodos]);

  const progress = useMemo(() => {
    const total =
      stats.pending + stats.completed + stats.inProgress + stats.archived;
    if (!total) return 0;
    return Math.round((stats.completed / total) * 100);
  }, [stats]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    setIsSubmitting(true);

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const payload: Partial<Todo> = {
      title: String(data.title),
      description: String(data.description),
      priority: String(data.priority) as Todo["priority"],
      dueDate: String(data.dueDate),
    };

    try {
      await addTodo(payload);

      toast.success("Task created successfully");

      setIsFormOpen(false);

      form.reset();
    } catch (err) {
      console.error("CREATE TODO ERROR:", err);
      toast.error("Failed to create task");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBulkComplete = async () => {
    try {
      await bulkUpdate(selected, "completed");
      setSelected([]);
      toast.success(`Marked ${selected.length} tasks as completed`);
    } catch {
      toast.error("Bulk update failed");
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      setDeleting(true);
      await deleteTodo(deleteId);
      toast.success("Task deleted");
      setDeleteId(null);
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  const toggleSelection = (id: string, checked: boolean) => {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((i) => i !== id),
    );
  };

  const selectAll = () => {
    if (selected.length === filteredTodos.length) {
      setSelected([]);
    } else {
      setSelected(filteredTodos.map((t) => t._id));
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-white border border-slate-100 rounded-2xl p-6 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Productivity
              </h2>
              <p className="text-sm text-slate-500">
                {progress}% tasks completed
              </p>
            </div>
            <div className="text-3xl font-extrabold text-indigo-600">
              {progress}%
            </div>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <StatCard label="Pending" value={stats.pending} />
          <StatCard label="Completed" value={stats.completed} />
          <StatCard label="In Progress" value={stats.inProgress} />
          <StatCard label="Archived" value={stats.archived} />
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-6 flex flex-col lg:flex-row gap-3">
          <div className="flex-1 relative">
            <Search
              size={18}
              className="absolute left-3 top-3.5 text-slate-400"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-100 outline-none"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            <FilterSelect
              value={priorityFilter}
              onChange={setPriorityFilter}
              options={["all", "low", "medium", "high", "urgent"]}
              label="Priority"
            />
            <FilterSelect
              value={statusFilter}
              onChange={setStatusFilter}
              options={["all", "pending", "completed"]}
              label="Status"
            />
          </div>
        </div>

        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-slate-900">Task Overview</h1>
            {filteredTodos.length > 0 && (
              <button
                onClick={selectAll}
                className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
              >
                <CheckSquare size={16} />
                {selected.length === filteredTodos.length
                  ? "Deselect All"
                  : "Select All"}
              </button>
            )}
          </div>

          <div className="flex gap-3 flex-wrap items-center">
            {selected.length > 0 && (
              <button
                onClick={handleBulkComplete}
                className="px-5 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 font-bold transition-all shadow-sm"
              >
                Mark {selected.length} Completed
              </button>
            )}

            <button
              onClick={() => setIsFormOpen(!isFormOpen)}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 flex items-center gap-2 shadow-md shadow-indigo-200 transition-all active:scale-95"
            >
              {isFormOpen ? <X size={18} /> : <Plus size={18} />}
              {isFormOpen ? "Cancel" : "New Task"}
            </button>
          </div>
        </div>

        {isFormOpen && (
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-2xl shadow-lg border border-indigo-100 mb-8 grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <input
              name="title"
              placeholder="Task title"
              className="col-span-2 p-3 border border-slate-200 rounded-xl"
              required
            />
            <textarea
              name="description"
              rows={2}
              placeholder="Description"
              className="col-span-2 p-3 border border-slate-200 rounded-xl resize-none"
            />
            <select
              name="priority"
              className="p-3 border border-slate-200 rounded-xl"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
              <option value="urgent">Urgent Priority</option>
            </select>
            <div className="relative">
              <Calendar
                size={18}
                className="absolute left-3.5 top-3.5 text-indigo-500"
              />
              <input
                type="date"
                name="dueDate"
                className="w-full p-3 pl-11 border border-slate-200 rounded-xl"
              />
            </div>

            <button
              disabled={isSubmitting}
              className="col-span-2 bg-slate-900 text-white py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 disabled:opacity-70"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <Plus size={20} /> Create Task
                </>
              )}
            </button>
          </form>
        )}

        {loading ? (
          <div className="flex justify-center items-center p-20">
            <Loader2 className="animate-spin text-indigo-500" size={44} />
          </div>
        ) : (
          <div className="grid gap-3">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                selected={selected}
                toggleSelection={toggleSelection}
                toggleTodo={toggleTodo}
                onDeleteClick={() => setDeleteId(todo._id)}
              />
            ))}
          </div>
        )}

        {pages > 1 && (
          <div className="flex justify-center items-center gap-6 mt-12 bg-white inline-flex mx-auto p-2 rounded-2xl shadow-sm border border-slate-100">
            <button
              disabled={page <= 1}
              onClick={() => fetchTodos({ page: page - 1 })}
              className="p-2 border border-slate-200 rounded-xl disabled:opacity-30"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="font-bold text-slate-700 text-sm">
              Page {page} of {pages}
            </span>
            <button
              disabled={page >= pages}
              onClick={() => fetchTodos({ page: page + 1 })}
              className="p-2 border border-slate-200 rounded-xl disabled:opacity-30"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </main>

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setDeleteId(null)}
          />
          <div className="relative bg-white w-[92%] max-w-md rounded-3xl shadow-2xl border border-slate-100 p-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-4">
                <Trash2 className="text-red-500" />
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                Delete Task?
              </h3>

              <p className="text-slate-500 text-sm mb-6">
                This action cannot be undone. This will permanently remove the
                task.
              </p>

              <div className="flex gap-3 w-full">
                <button
                  onClick={() => setDeleteId(null)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  onClick={confirmDelete}
                  disabled={deleting}
                  className="flex-1 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {deleting ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : (
                    "Delete"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value }: { label: string; value: number }) => (
  <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
      {label}
    </p>
    <h2 className="text-3xl font-extrabold">{value}</h2>
  </div>
);

const FilterSelect = ({
  value,
  onChange,
  options,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  label: string;
}) => (
  <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-xl bg-white">
    <Filter size={14} />
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-transparent outline-none text-sm font-medium"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {label}: {o}
        </option>
      ))}
    </select>
  </div>
);

interface TodoItemProps {
  todo: Todo;
  selected: string[];
  toggleSelection: (id: string, checked: boolean) => void;
  toggleTodo: (id: string, next: boolean) => Promise<void>;
  onDeleteClick: () => void;
}

const TodoItem = ({
  todo,
  selected,
  toggleSelection,
  toggleTodo,
  onDeleteClick,
}: TodoItemProps) => (
  <div
    className={`group bg-white p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between shadow-sm hover:shadow-md transition ${
      selected.includes(todo._id)
        ? "border-indigo-300 ring-2 ring-indigo-50"
        : "border-slate-200"
    }`}
  >
    <div className="flex items-center gap-4 w-full">
      <input
        type="checkbox"
        checked={selected.includes(todo._id)}
        onChange={(e) => toggleSelection(todo._id, e.target.checked)}
        className="w-5 h-5"
      />

      <button onClick={() => toggleTodo(todo._id, todo.status !== "completed")}>
        {todo.status === "completed" ? (
          <CheckCircle className="text-emerald-500" />
        ) : (
          <Circle className="text-slate-300" />
        )}
      </button>

      <div className="flex-1">
        <h3
          className={`font-bold ${
            todo.status === "completed"
              ? "line-through text-slate-400"
              : "text-slate-800"
          }`}
        >
          {todo.title}
        </h3>

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span
            className={`text-xs px-2 py-1 rounded-md border font-semibold capitalize ${
              priorityStyles[todo.priority]
            }`}
          >
            {todo.priority}
          </span>

          {todo.dueDate && (
            <span className="text-xs px-2 py-1 rounded-md border text-slate-600 bg-slate-50">
              {new Date(todo.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>

        {todo.description && (
          <p className="text-sm text-slate-500 mt-1">{todo.description}</p>
        )}
      </div>
    </div>

    <button
      onClick={onDeleteClick}
      className="text-slate-400 hover:text-red-600"
    >
      <Trash2 size={18} />
    </button>
  </div>
);

export default TodoPage;
