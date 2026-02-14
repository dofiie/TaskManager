//takes a value/data/timestamp -> validates ->readable date

export const formatDate = (value) => {
    if (!value) return "-";

    const d = new Date(value);
    if(Number.isNaN(d.getTime())) {
        return "-";
    }
    return d.toLocaleDateString();
    //local india - dd/mm/yyyy
    //local us - mm/dd/yyyy
}

// Format date with time
export const formatDateTime = (value) => {
    if (!value) return "-";

    const d = new Date(value);
    if (Number.isNaN(d.getTime())) {
        return "-";
    }
    
    return d.toLocaleDateString() + " " + d.toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// Get status badge color
export const normalizeStatusKey = (status) => {
    const raw = (status || "").toString().toLowerCase();
    if (raw.includes("progress")) return "in_progress";
    if (raw.includes("pending")) return "pending";
    if (raw.includes("completed")) return "completed";
    return raw.replace(/\s+/g, "_");
};

export const normalizePriorityKey = (priority) => {
    const raw = (priority || "").toString().toLowerCase();
    if (raw.includes("high")) return "high";
    if (raw.includes("medium")) return "medium";
    if (raw.includes("low")) return "low";
    return raw;
};

export const getStatusColor = (status) => {
    const key = normalizeStatusKey(status);
    switch (key) {
        case 'completed':
            return 'success';
        case 'in_progress':
            return 'info';
        case 'pending':
            return 'warning';
        default:
            return 'secondary';
    }
}

// Get priority badge color
export const getPriorityColor = (priority) => {
    const key = normalizePriorityKey(priority);
    switch (key) {
        case 'high':
            return 'danger';
        case 'medium':
            return 'warning';
        case 'low':
            return 'success';
        default:
            return 'secondary';
    }
}

// Format status text
export const formatStatus = (status) => {
    const key = normalizeStatusKey(status);
    switch (key) {
        case "pending":
            return "Pending";
        case "in_progress":
            return "In Progress";
        case "completed":
            return "Completed";
        default:
            return status || "-";
    }
}

export const formatPriority = (priority) => {
    const key = normalizePriorityKey(priority);
    switch (key) {
        case "low":
            return "Low";
        case "medium":
            return "Medium";
        case "high":
            return "High";
        default:
            return priority || "-";
    }
}