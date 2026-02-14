import api from "./api.js";

// Fetch all users
export const fetchUsers = async () => {
    const result = await api.get("/users");
    return result.data;
};

// Alias for fetchUsers to match backend naming convention
export const getAllUsers = fetchUsers;

// Fetch a single user by ID
export const fetchUserById = async (id) => {
    const result = await api.get(`/users/${id}`);
    return result.data;
};

// Alias for fetchUserById to match backend naming convention
export const getUserById = fetchUserById;

// Create a new user
export const createUser = async (userData) => {
    const result = await api.post("/users", userData);
    return result.data;
};

// Update an existing user
export const updateUser = async (id, userData) => {
    const result = await api.put(`/users/${id}`, userData);
    return result.data;
};

// Delete a user
export const deleteUser = async (id) => {
    const result = await api.delete(`/users/${id}`);
    return result.data;
};
