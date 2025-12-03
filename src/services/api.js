import axios from "axios";

const api = axios.create({
  // baseURL: "localhost:5000/api",
  // baseURL: "http://localhost:5000/api",
  baseURL: "https://trident-backend-gamma.vercel.app/api",
});

// request interceptor -> har request pe token laga dega
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
