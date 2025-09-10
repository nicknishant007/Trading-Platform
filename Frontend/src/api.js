
import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const api = axios.create({
  baseURL,
  withCredentials: true, // needed to send/receive cookies
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
