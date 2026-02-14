import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginApi } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) navigate("/tasks", { replace: true });
  }, [isAuthenticated, navigate]);

  const onChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const payload = await loginApi(form);
      const token = payload?.data?.token;
      const user = payload?.data?.user;

      if (!token || !user) {
        setError("Login response missing token/user.");
        return;
      }

      login({ token, user });

      const from = location.state?.from;
      navigate(from || "/tasks", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Login failed");
    }
  };

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-12 col-md-6 col-lg-5">
        <div className="card shadow-custom auth-card">
          <div className="card-body p-5">
            <div className="text-center mb-4">
              <div className="icon-wrapper mx-auto mb-3">
                <i className="bi bi-box-arrow-in-right" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <h3 className="fw-bold text-gradient">Welcome Back</h3>
              <p className="text-muted">Sign in to your account</p>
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
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button className="btn btn-dark w-100 py-2 mb-3" type="submit">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Sign In
              </button>
            </form>

            <div className="text-center">
              <hr className="my-3" />
              <span className="text-muted">Don't have an account? </span>
              <Link to="/register" className="fw-semibold">Create Account</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}