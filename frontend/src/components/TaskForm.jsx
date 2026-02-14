import { useEffect, useState } from "react";
import { fetchUsersApi } from "../api/userApi";

export default function TaskForm({
  initialValues,
  isAdmin,
  onSubmit,
  onBack,
  submitLabel,
}) {
  const normalizeStatus = (value) => {
    if (!value) return "Pending";
    const v = value.toString();
    const lower = v.toLowerCase();
    if (lower === "pending") return "Pending";
    if (lower === "in_progress" || lower === "in progress") return "In Progress";
    if (lower === "completed") return "Completed";
    return v;
  };

  const normalizePriority = (value) => {
    if (!value) return "Medium";
    const v = value.toString();
    const lower = v.toLowerCase();
    if (lower === "low") return "Low";
    if (lower === "medium") return "Medium";
    if (lower === "high") return "High";
    return v;
  };

  const [form, setForm] = useState({
    title: initialValues.title || "",
    description: initialValues.description || "",
    status: normalizeStatus(initialValues.status),
    priority: normalizePriority(initialValues.priority),
    dueDate: initialValues.dueDate ? initialValues.dueDate.slice(0, 10) : "",
    userId: initialValues.userId || "",
  });

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState("");

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    const loadUsers = async () => {
      setUsersLoading(true);
      setUsersError("");
      try {
        const res = await fetchUsersApi({
          page: 1,
          limit: 100,
          sortBy: "name",
          order: "asc",
        });
        if (active) setUsers(res.data || []);
      } catch (err) {
        if (active) {
          setUsersError(
            err?.response?.data?.message ||
              err?.message ||
              "Failed to load users",
          );
        }
      } finally {
        if (active) setUsersLoading(false);
      }
    };
    loadUsers();
    return () => {
      active = false;
    };
  }, [isAdmin]);

  const change = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      description: form.description,
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate ? form.dueDate : null,
      ...(isAdmin && form.userId ? { userId: form.userId } : {}),
    };
    await onSubmit(payload);
  };

  return (
    <div className="card shadow-custom border-0">
      <div className="card-body p-4">
        <form onSubmit={submit}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label fw-semibold">
                <i className="bi bi-clipboard me-2"></i>
                Task Title
              </label>
              <input
                className="form-control"
                name="title"
                value={form.title}
                onChange={change}
                placeholder="Enter task title"
                minLength={2}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold">
                <i className="bi bi-text-paragraph me-2"></i>
                Description
              </label>
              <textarea
                className="form-control"
                name="description"
                value={form.description}
                onChange={change}
                placeholder="Describe your task..."
                rows={4}
              />
            </div>

            <div className="col-12 col-md-4">
              <label className="form-label fw-semibold">
                <i className="bi bi-arrow-repeat me-2"></i>
                Status
              </label>
              <select
                className="form-select"
                name="status"
                value={form.status}
                onChange={change}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="col-12 col-md-4">
              <label className="form-label fw-semibold">
                <i className="bi bi-flag me-2"></i>
                Priority
              </label>
              <select
                className="form-select"
                name="priority"
                value={form.priority}
                onChange={change}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="col-12 col-md-4">
              <label className="form-label fw-semibold">
                <i className="bi bi-calendar-event me-2"></i>
                Due Date
              </label>
              <input
                className="form-control"
                name="dueDate"
                type="date"
                value={form.dueDate}
                onChange={change}
              />
            </div>

            {isAdmin && (
              <div className="col-12">
                <label className="form-label fw-semibold">
                  <i className="bi bi-person-circle me-2"></i>
                  Assign to User (optional)
                </label>
                <select
                  className="form-select"
                  name="userId"
                  value={form.userId}
                  onChange={change}
                  disabled={usersLoading}
                >
                  <option value="">Assign to me (default)</option>
                  {usersLoading && (
                    <option value="" disabled>
                      Loading users...
                    </option>
                  )}
                  {!usersLoading && users.length === 0 && (
                    <option value="" disabled>
                      No users available
                    </option>
                  )}
                  {users.map((u) => (
                    <option key={u._id} value={u._id}>
                      {u.name} — {u.email}
                    </option>
                  ))}
                </select>
                {usersError && (
                  <div className="form-text text-danger">
                    <i className="bi bi-exclamation-triangle me-1"></i>
                    {usersError}
                  </div>
                )}
                {!usersError && (
                  <div className="form-text">
                    <i className="bi bi-info-circle me-1"></i>
                    Leave empty to assign to yourself by default
                  </div>
                )}
              </div>
            )}

            <div className="col-12 d-flex gap-2 mt-4 pt-3 border-top">
              <button className="btn btn-dark" type="submit">
                <i className="bi bi-check-circle me-2"></i>
                {submitLabel}
              </button>
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={onBack}
              >
                <i className="bi bi-x-circle me-2"></i>
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}