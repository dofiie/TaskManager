
import axiosClient from "./axiosClient";

export const loginApi = async ({email, password}) => {
    const response = await axiosClient.post('/auth/login', {email, password});
    return response.data; //success,message,data
};

export const registerApi = async ({name, email, password}) => {
    const res = await axiosClient.post('/auth/register', {name, email, password});
    return res.data; //success,message,data
};
