import { formatDate, getPriorityColor, getStatusColor, formatStatus, formatPriority, normalizePriorityKey, normalizeStatusKey } from "../util/format.js"

export default function TaskCard({task, onView, onEdit, onDelete}) {
    const priorityKey = normalizePriorityKey(task.priority);
    const statusKey = normalizeStatusKey(task.status);
    const priorityClass = `priority-${priorityKey || "medium"}`;
    
    return (
        <div className={`card h-100 shadow-sm ${priorityClass}`}>
            <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title mb-0 flex-grow-1">{task.title}</h5>
                    <span className={`badge text-bg-${getPriorityColor(task.priority)} ms-2`}>
                        <i className="bi bi-flag-fill me-1"></i>
                        {formatPriority(task.priority)}
                    </span>
                </div>
                
                <p className="card-text text-muted mb-3" style={{ 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis', 
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                }}>
                    {task.description || "No description"}
                </p>
                
                <div className="mb-3">
                    <span className={`badge text-bg-${getStatusColor(task.status)}`}>
                        <i className={`bi ${
                            statusKey === 'completed' ? 'bi-check-circle' : 
                            statusKey === 'in_progress' ? 'bi-arrow-repeat' : 
                            'bi-clock'
                        } me-1`}></i>
                        {formatStatus(task.status)}
                    </span>
                </div>
                
                <div className="mt-auto">
                    <p className="card-text mb-3">
                        <small className="text-muted">
                            <i className="bi bi-calendar-event me-1"></i>
                            Created: {formatDate(task.createdAt)}
                        </small>
                        {task.dueDate && (
                            <>
                                <br />
                                <small className="text-muted">
                                    <i className="bi bi-calendar-check me-1"></i>
                                    Due: {formatDate(task.dueDate)}
                                </small>
                            </>
                        )}
                    </p>
                    
                    <div className="d-flex gap-2">
                        <button 
                            className="btn btn-primary btn-sm flex-grow-1" 
                            onClick={() => onView(task._id)}
                        >
                            <i className="bi bi-eye me-1"></i>
                            View
                        </button>
                        <button 
                            className="btn btn-secondary btn-sm" 
                            onClick={() => onEdit(task._id)}
                        >
                            <i className="bi bi-pencil"></i>
                        </button>
                        <button 
                            className="btn btn-danger btn-sm" 
                            onClick={() => onDelete(task._id)}
                        >
                            <i className="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}   