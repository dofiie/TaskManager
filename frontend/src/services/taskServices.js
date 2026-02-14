import api from "./api.js";

// Fetch all tasks
const fetchTasks = async () => {
    const result = await api.get("/tasks");
    return result.data;
};

// Alias for fetchTasks to match backend naming convention
const getAllTasks = fetchTasks;

// Fetch a single task by ID
const fetchTaskById = async (id) => {
    const result = await api.get(`/tasks/${id}`);
    return result.data;
};

// Alias for fetchTaskById to match backend naming convention
const getTaskById = fetchTaskById;

// Create a new task
const createTask = async (taskData) => {
    const result = await api.post("/tasks", taskData);
    return result.data;
};

// Update an existing task
const updateTask = async (id, taskData) => {
    const result = await api.put(`/tasks/${id}`, taskData);
    return result.data;
};

// Delete a task
const deleteTask = async (id) => {
    const result = await api.delete(`/tasks/${id}`);
    return result.data;
};

export { 
    fetchTasks, 
    getAllTasks, 
    fetchTaskById, 
    getTaskById, 
    createTask, 
    updateTask, 
    deleteTask 
};