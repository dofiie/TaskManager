import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerApi } from "../api/authApi";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await registerApi(form);
      navigate("/login", { replace: true });
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.message || "Register failed",
      );
    }
  };

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-12 col-md-6 col-lg-5">
        <div className="card shadow-custom auth-card">
          <div className="card-body p-5">
            <div className="text-center mb-4">
              <div className="icon-wrapper mx-auto mb-3">
                <i className="bi bi-person-plus" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <h3 className="fw-bold text-gradient">Create Account</h3>
              <p className="text-muted">Join us to manage your tasks</p>
            </div>

            {error && (
              <div className="alert alert-danger d-flex align-items-center">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            )}

            <form onSubmit={onSubmit}>
              <div className="mb-3">
                <label className="form-label">
                  <i className="bi bi-person me-2"></i>
                  Full Name
                </label>
                <input
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Enter your full name"
                  minLength={3}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  <i className="bi bi-envelope me-2"></i>
                  Email Address
                </label>
                <input
                  className="form-control"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">
                  <i className="bi bi-lock me-2"></i>
                  Password
                </label>
                <input
                  className="form-control"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={onChange}
                  placeholder="Enter your password (min 6 characters)"
                  minLength={6}
                  required
                />
              </div>

              <button className="btn btn-dark w-100 py-2 mb-3" type="submit">
                <i className="bi bi-person-plus me-2"></i>
                Create Account
              </button>
            </form>

            <div className="text-center">
              <hr className="my-3" />
              <span className="text-muted">Already have an account? </span>
              <Link to="/login" className="fw-semibold">Sign In</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}