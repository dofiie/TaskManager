import { formatPriority, formatStatus, normalizePriorityKey, normalizeStatusKey } from "../util/format";

const TaskItem = ({task}) => {
    const statusKey = normalizeStatusKey(task.status);
    const priorityKey = normalizePriorityKey(task.priority);

    return (
        <div className="card mb-3">
            <div className="card-body">
                <h5 className="card-title">
                    {task.title}
                </h5>
                <p className="card-text">
                    {task.description}
                </p>
                <span className={`badge ${statusKey === 'completed' ? 'bg-success' : statusKey === 'in_progress' ? 'bg-info' : 'bg-warning'}`}>
                    {formatStatus(task.status)}
                </span>
                <span className={`badge ms-2 ${priorityKey === 'high' ? 'bg-danger' : priorityKey === 'medium' ? 'bg-warning' : 'bg-info'}`}>
                    {formatPriority(task.priority)} Priority
                </span>
            </div>
        </div>
    )
}

export default TaskItem;