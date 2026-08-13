import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_BASE,
});

// --- Projects ---
export const getProjects = () => api.get("/projects").then((r) => r.data);
export const createProject = (data, passcode) =>
  api
    .post("/projects", data, { headers: { "x-admin-passcode": passcode } })
    .then((r) => r.data);
export const updateProject = (id, data, passcode) =>
  api
    .put(`/projects/${id}`, data, { headers: { "x-admin-passcode": passcode } })
    .then((r) => r.data);
export const deleteProject = (id, passcode) =>
  api
    .delete(`/projects/${id}`, { headers: { "x-admin-passcode": passcode } })
    .then((r) => r.data);

// --- Achievements ---
export const getAchievements = () => api.get("/achievements").then((r) => r.data);
export const createAchievement = (data, passcode) =>
  api
    .post("/achievements", data, { headers: { "x-admin-passcode": passcode } })
    .then((r) => r.data);
export const updateAchievement = (id, data, passcode) =>
  api
    .put(`/achievements/${id}`, data, { headers: { "x-admin-passcode": passcode } })
    .then((r) => r.data);
export const deleteAchievement = (id, passcode) =>
  api
    .delete(`/achievements/${id}`, { headers: { "x-admin-passcode": passcode } })
    .then((r) => r.data);
