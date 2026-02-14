import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link
          className="navbar-brand d-flex align-items-center"
          to={isAuthenticated ? "/tasks" : "/login"}
        >
          <i className="bi bi-check2-square me-2"></i>
          Task Manager
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#tm_navbar"
          aria-controls="tm_navbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="tm_navbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {!isAuthenticated ? (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">
                    <i className="bi bi-box-arrow-in-right me-1"></i>
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/register">
                    <i className="bi bi-person-plus me-1"></i>
                    Register
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/tasks">
                    <i className="bi bi-list-task me-1"></i>
                    Tasks
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/tasks/create">
                    <i className="bi bi-plus-circle me-1"></i>
                    Create Task
                  </NavLink>
                </li>

                {user?.role === "admin" && (
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/users">
                      <i className="bi bi-people me-1"></i>
                      Users
                    </NavLink>
                  </li>
                )}
              </>
            )}
          </ul>

          {isAuthenticated && (
            <div className="d-flex align-items-center gap-3">
              <div className="text-light d-none d-lg-flex align-items-center">
                <i className="bi bi-person-circle me-2"></i>
                <div className="d-flex flex-column">
                  <small className="fw-semibold text-white">{user?.name}</small>
                  <small className="text-white-50" style={{ fontSize: '0.75rem' }}>
                    {user?.email}
                  </small>
                </div>
                <span className="badge text-bg-warning ms-2">{user?.role}</span>
              </div>
              <button
                className="btn btn-outline-light btn-sm"
                onClick={onLogout}
              >
                <i className="bi bi-box-arrow-right me-1"></i>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}