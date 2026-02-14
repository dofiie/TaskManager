import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchTaskByIdApi } from "../api/taskApi";
import { formatDate, formatDateTime, getPriorityColor, getStatusColor, formatStatus, formatPriority, normalizeStatusKey } from "../util/format";
import { useAuth } from "../context/AuthContext";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [task, setTask] = useState(null);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    try {
      const res = await fetchTaskByIdApi(id);
      setTask(res.data);
    } catch (err) {
      // ownership / not found → NotFound as per requirement
      navigate("/not-found", { replace: true });
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!task && !error) return (
    <div className="spinner-container">
      <div className="custom-spinner"></div>
    </div>
  );

  const assigned =
    task?.user && typeof task.user === "object" ? task.user : null;

  const statusKey = normalizeStatusKey(task?.status);

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-10">
        <div className="card shadow-custom border-0">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-start mb-4">
              <div className="flex-grow-1">
                <h3 className="fw-bold mb-2">
                  <i className="bi bi-clipboard-check text-primary me-2"></i>
                  {task.title}
                </h3>
                <div className="d-flex gap-2 flex-wrap">
                  <span className={`badge text-bg-${getStatusColor(task.status)}`}>
                    <i className={`bi ${
                      statusKey === 'completed' ? 'bi-check-circle' : 
                      statusKey === 'in_progress' ? 'bi-arrow-repeat' : 
                      'bi-clock'
                    } me-1`}></i>
                    {formatStatus(task.status)}
                  </span>
                  <span className={`badge text-bg-${getPriorityColor(task.priority)}`}>
                    <i className="bi bi-flag-fill me-1"></i>
                    {formatPriority(task.priority)} priority
                  </span>
                </div>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-12">
                <div className="card bg-light">
                  <div className="card-body">
                    <h6 className="fw-semibold mb-2">
                      <i className="bi bi-text-paragraph me-2"></i>
                      Description
                    </h6>
                    <p className="mb-0 text-muted">{task.description || "No description provided"}</p>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-calendar-check text-primary me-2"></i>
                      <strong>Due Date</strong>
                    </div>
                    <p className="mb-0">{formatDate(task.dueDate)}</p>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-calendar-plus text-success me-2"></i>
                      <strong>Created At</strong>
                    </div>
                    <p className="mb-0">{formatDateTime(task.createdAt)}</p>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-calendar-event text-info me-2"></i>
                      <strong>Last Updated</strong>
                    </div>
                    <p className="mb-0">{formatDateTime(task.updatedAt)}</p>
                  </div>
                </div>
              </div>

              {isAdmin && assigned && (
                <div className="col-12">
                  <div className="card border-primary">
                    <div className="card-body">
                      <h6 className="fw-semibold mb-3">
                        <i className="bi bi-person-circle text-primary me-2"></i>
                        Assigned To
                      </h6>
                      <div className="d-flex align-items-center">
                        <div className="icon-wrapper me-3">
                          <i className="bi bi-person" style={{ fontSize: '1.25rem' }}></i>
                        </div>
                        <div>
                          <div className="fw-semibold">{assigned.name}</div>
                          <div className="text-muted small">
                            <i className="bi bi-envelope me-1"></i>
                            {assigned.email}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="d-flex gap-3 mt-4 pt-3 border-top">
              <button
                className="btn btn-outline-secondary"
                onClick={() => navigate("/tasks")}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Back to Tasks
              </button>
              <button
                className="btn btn-primary"
                onClick={() => navigate(`/tasks/${id}/edit`)}
              >
                <i className="bi bi-pencil me-2"></i>
                Edit Task
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}