import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all recipes
export const fetchRecipes = (params) =>
  api.get("/api/recipes", { params });

// Get recipe by ID
export const fetchRecipeById = (id) =>
  api.get(`/api/recipes/${id}`);

export default api;
