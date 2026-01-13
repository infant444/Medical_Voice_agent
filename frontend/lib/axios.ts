import { BASEURL } from "@/content/url";
import axios from "axios";

const api = axios.create({
  baseURL: BASEURL,
  withCredentials: true, // 🔴 REQUIRED for cookies
});
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const user = JSON.parse(
      localStorage.getItem("user_nexira") || "null"
    );

    if (user?.token) {
      config.headers['access_token'] = user.token;
    }
  }

  return config;
});

export default api;
