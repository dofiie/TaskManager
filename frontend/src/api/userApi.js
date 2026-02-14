import axiosClient from "./axiosClient";

export const fetchUsersApi = async (params) => {
  const res = await axiosClient.get("/users", { params });
  const payload = res.data || {};
  const { users = [], ...meta } = payload;
  return { data: users, meta };
};

export const createUserApi = async (payload) => {
  const res = await axiosClient.post("/users", payload);
  return { data: res.data };
};

export const updateUserApi = async (id, payload) => {
  const res = await axiosClient.put(`/users/${id}`, payload);
  return { data: res.data };
};

export const deleteUserApi = async (id) => {
  const res = await axiosClient.delete(`/users/${id}`);
  return { data: res.data };
};