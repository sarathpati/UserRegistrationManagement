
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/users"
});

// Register user
export const registerUser = (data) =>
    API.post("/register", data);

// Get all users
export const getUsers = (search = "", status = "") =>
    API.get("/", {
        params: { search, status }
    });

// Get user by ID
export const getUserById = (id) =>
    API.get(`/${id}`);

// Update user
export const updateUser = (id, data) =>
    API.put(`/${id}`, data);

// Delete user
export const deleteUser = (id) =>
    API.delete(`/${id}`);

// Activate / Deactivate
export const updateUserStatus = (id, status) =>
    API.patch(`/${id}/status`, { status });

export default API;