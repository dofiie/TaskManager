import  { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTaskApi } from "../api/taskApi";
import TaskForm from "../components/TaskForm";
import { useAuth } from "../context/AuthContext";

export default function TaskCreate() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const submit = async (payload) => {
    setError("");
    try {
      await createTaskApi(payload);
      navigate("/tasks", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Create failed");
    }
  };

  return (
    <div>
      <div className="mb-4">
        <h3 className="fw-bold">
          <i className="bi bi-plus-circle me-2 text-primary"></i>
          Create New Task
        </h3>
        <p className="text-muted">Fill in the details to create a new task</p>
      </div>
      
      {error && (
        <div className="alert alert-danger d-flex align-items-center mb-4">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </div>
      )}

      <TaskForm
        initialValues={{
          title: "",
          description: "",
          status: "Pending",
          priority: "Medium",
          dueDate: "",
          userId: "",
        }}
        isAdmin={isAdmin}
        onSubmit={submit}
        onBack={() => navigate("/tasks")}
        submitLabel="Create Task"
      />
    </div>
  );
}