import { LOGIN, LOGOUT, ME, SIGNUP } from "@/content/url";
import api from "@/lib/axios";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

export const AuthService = {
  login: async (payload: LoginPayload) => {
    const res = await api.post(LOGIN, payload);
    console.log("res", res.data);
    return res.data; // { success, user }
  },

  signup: async (payload: SignupPayload) => {
    console.log("payload", payload);
    const res = await api.post(SIGNUP, payload);
    return res.data;
  },

  logout: async () => {
    const res = await api.post(LOGOUT);
    if (res.status = 200) {
      localStorage.removeItem("user_nexira");
      window.location.href = "/auth";

    }

  },

  getProfile: async () => {
    const res = await api.get(ME);
    return res.data;
  },
  getCurrentUser() {
    if (typeof window === "undefined") return null;

    const user = localStorage.getItem("user_nexira");
    return user ? JSON.parse(user) : null;
  },

};
