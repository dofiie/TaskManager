export default function TaskFilters({
  isAdmin,
  value, //meta
  onChange,
  onApply,
  onReset,
}) {
  return (
    <div className="card shadow-sm mb-4 border-0">
      <div className="card-body p-4">
        <h6 className="fw-semibold mb-3">
          <i className="bi bi-funnel me-2 text-primary"></i>
          Filter & Sort Tasks
        </h6>
        <div className="row g-3 align-items-end">
          <div className="col-12 col-md-3">
            <label className="form-label fw-semibold">
              <i className="bi bi-arrow-repeat me-1"></i>
              Status
            </label>
            <select
              className="form-select"
              value={value.status}
              onChange={(e) =>
                onChange({ ...value, status: e.target.value, page: 1 })
              }
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="col-12 col-md-3">
            <label className="form-label fw-semibold">
              <i className="bi bi-flag me-1"></i>
              Priority
            </label>
            <select
              className="form-select"
              value={value.priority}
              onChange={(e) =>
                onChange({ ...value, priority: e.target.value, page: 1 })
              }
            >
              <option value="">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          {isAdmin && (
            <div className="col-12 col-md-3">
              <label className="form-label fw-semibold">
                <i className="bi bi-person me-1"></i>
                User ID
              </label>
              <input
                className="form-control"
                placeholder="Filter by userId"
                value={value.userId}
                onChange={(e) =>
                  onChange({ ...value, userId: e.target.value, page: 1 })
                }
              />
            </div>
          )}

          <div className="col-12 col-md-3">
            <label className="form-label fw-semibold">
              <i className="bi bi-sort-down me-1"></i>
              Sort By
            </label>
            <div className="d-flex gap-2">
              <select
                className="form-select"
                value={value.sortBy}
                onChange={(e) =>
                  onChange({ ...value, sortBy: e.target.value, page: 1 })
                }
              >
                <option value="createdAt">Created</option>
                <option value="dueDate">Due Date</option>
                <option value="priority">Priority</option>
              </select>

              <select
                className="form-select"
                value={value.order}
                onChange={(e) =>
                  onChange({ ...value, order: e.target.value, page: 1 })
                }
              >
                <option value="desc">Desc</option>
                <option value="asc">Asc</option>
              </select>
            </div>
          </div>

          <div className="col-12 d-flex gap-2">
            <button className="btn btn-dark" onClick={onApply}>
              <i className="bi bi-check-circle me-2"></i>
              Apply Filters
            </button>
            <button className="btn btn-outline-secondary" onClick={onReset}>
              <i className="bi bi-arrow-counterclockwise me-2"></i>
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}