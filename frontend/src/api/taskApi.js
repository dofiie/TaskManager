import axiosClient from "./axiosClient";

export const fetchTasksApi = async (params) => {
    const res = await axiosClient.get('/tasks', { params });
    const payload = res.data || {};
    const { tasks = [], ...meta } = payload;
    return { data: tasks, meta };
}

export const createTaskApi = async (payload) => {
    const res = await axiosClient.post('/tasks', payload);
    return { data: res.data };
}

export const fetchTaskByIdApi = async (id) => {
    const res = await axiosClient.get(`/tasks/${id}`);
    return { data: res.data };
}

export const updateTaskApi = async (taskId, payload) => {
    const res = await axiosClient.put(`/tasks/${taskId}`, payload);
    return { data: res.data };
}

export const deleteTaskApi = async (id) => {
    const res = await axiosClient.delete(`/tasks/${id}`);
    return { data: res.data };
}

