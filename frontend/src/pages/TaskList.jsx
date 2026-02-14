import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchTasksApi, deleteTaskApi } from "../api/taskApi";
import TaskFilters from "../components/TaskFilters";
import TaskCard from "../components/TaskCard";
import Pagination from "../components/Pagination";
import { useAuth } from "../context/AuthContext";
import ConfirmModal from "../components/ConfirmModal";

export default function TasksList() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const navigate = useNavigate();

  const [query, setQuery] = useState({
    page: 1,
    limit: 9,
    status: "",
    priority: "",
    userId: "",
    sortBy: "createdAt",
    order: "desc",
  });

  const [tasks, setTasks] = useState([]);
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirmTaskId, setConfirmTaskId] = useState(null);

  const load = async () => {
    setError("");
    setLoading(true);
    try {
      const params = {
        page: query.page,
        limit: query.limit,
        status: query.status || undefined,
        priority: query.priority || undefined,
        sortBy: query.sortBy,
        order: query.order,
        ...(isAdmin && query.userId ? { userId: query.userId } : {}),
      };

      const res = await fetchTasksApi(params); //res.data
      setTasks(res.data || []);
      setMeta(res.meta || null);
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.message || "Failed to load tasks",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.page]);

  const applyFilters = () => {
    setQuery((p) => ({ ...p, page: 1 })); // triggers load via page change
    // But page already 1 may not trigger; so call load explicitly:
    load();
  };

  const resetFilters = () => {
    const next = {
      page: 1,
      limit: 9,
      status: "",
      priority: "",
      userId: "",
      sortBy: "createdAt",
      order: "desc",
    };
    setQuery(next);
    // call load immediately
    setTimeout(() => load(), 0);
  };

  const onDelete = async (id) => {
    try {
      await deleteTaskApi(id);
      // reload current page
      load();
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Delete failed");
    }
  };

  const onConfirmDelete = async () => {
    if (!confirmTaskId) return;
    const id = confirmTaskId;
    setConfirmTaskId(null);
    await onDelete(id);
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <h3 className="mb-0 fw-bold">
          <i className="bi bi-list-task me-2 text-primary"></i>
          My Tasks
        </h3>
        <button
          className="btn btn-dark"
          onClick={() => navigate("/tasks/create")}
        >
          <i className="bi bi-plus-circle me-2"></i>
          {isAdmin ? "Create / Assign Task" : "Create Task"}
        </button>
      </div>

      <TaskFilters
        isAdmin={isAdmin}
        value={query}
        onChange={setQuery}
        onApply={applyFilters}
        onReset={resetFilters}
      />

      {error && (
        <div className="alert alert-danger d-flex align-items-center">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </div>
      )}

      {loading ? (
        <div className="spinner-container">
          <div className="custom-spinner"></div>
        </div>
      ) : tasks.length === 0 ? (
        <div className="text-center py-5">
          <div className="icon-wrapper mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
            <i className="bi bi-inbox" style={{ fontSize: '2rem' }}></i>
          </div>
          <h5 className="text-muted">No tasks found</h5>
          <p className="text-muted">Create a new task to get started</p>
          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/tasks/create")}
          >
            <i className="bi bi-plus-circle me-2"></i>
            Create Your First Task
          </button>
        </div>
      ) : (
        <div className="row g-3">
          {tasks.map((t) => (
            <div className="col-12 col-md-6 col-lg-4" key={t._id}>
              <TaskCard
                task={t}
                onView={() => navigate(`/tasks/${t._id}`)}
                onEdit={() => navigate(`/tasks/${t._id}/edit`)}
                onDelete={() => setConfirmTaskId(t._id)}
              />
            </div>
          ))}
        </div>
      )}

      <Pagination
        meta={meta}
        onPageChange={(newPage) => setQuery((p) => ({ ...p, page: newPage }))}
      />

      <ConfirmModal
        open={Boolean(confirmTaskId)}
        title="Delete task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={onConfirmDelete}
        onCancel={() => setConfirmTaskId(null)}
      />
    </div>
  );
}