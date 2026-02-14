import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchTaskByIdApi, updateTaskApi } from "../api/taskApi";
import TaskForm from "../components/TaskForm";
import { useAuth } from "../context/AuthContext";

export default function TaskEdit() {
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
      // If admin-only populate is enabled, userId might be object; normalize to _id string
      const t = res.data;
      const normalizedUserId =
        t.user && typeof t.user === "object"
          ? t.user._id
          : t.user || t.userId;
      setTask({ ...t, userId: normalizedUserId || "" });
    } catch (err) {
      navigate("/not-found", { replace: true });
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const submit = async (payload) => {
    setError("");
    try {
      await updateTaskApi(id, payload);
      navigate(`/tasks/${id}`, { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Update failed");
    }
  };

  if (!task) return (
    <div className="spinner-container">
      <div className="custom-spinner"></div>
    </div>
  );

  return (
    <div>
      <div className="mb-4">
        <h3 className="fw-bold">
          <i className="bi bi-pencil-square me-2 text-primary"></i>
          Edit Task
        </h3>
        <p className="text-muted">Update the task details below</p>
      </div>
      
      {error && (
        <div className="alert alert-danger d-flex align-items-center mb-4">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </div>
      )}

      <TaskForm
        initialValues={task}
        isAdmin={isAdmin}
        onSubmit={submit}
        onBack={() => navigate(`/tasks/${id}`)}
        submitLabel="Save Changes"
      />
    </div>
  );
}