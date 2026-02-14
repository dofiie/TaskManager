import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-5 mt-5">
      <div className="icon-wrapper mx-auto mb-4" style={{ width: '100px', height: '100px' }}>
        <i className="bi bi-exclamation-triangle" style={{ fontSize: '3rem' }}></i>
      </div>
      <h1 className="display-1 fw-bold text-gradient">404</h1>
      <h3 className="mb-3">Page Not Found</h3>
      <p className="text-muted mb-5">The page you're looking for doesn't exist or you don't have permission to access it.</p>

      <div className="d-flex justify-content-center gap-3">
        <Link className="btn btn-dark" to="/tasks">
          <i className="bi bi-house-door me-2"></i>
          Go to Tasks
        </Link>
        <Link className="btn btn-outline-secondary" to="/login">
          <i className="bi bi-box-arrow-in-right me-2"></i>
          Go to Login
        </Link>
      </div>
    </div>
  );
}