import { BASEURL } from "@/content/url";
import axios from "axios";

const api = axios.create({
  baseURL: BASEURL,
  withCredentials: true, // 🔴 REQUIRED for cookies
});

export default api;
