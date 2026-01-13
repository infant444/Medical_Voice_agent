/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AuthService } from "@/services/auth.service";

type Mode = "login" | "signup";

interface FormState {
  name: string;
  email: string;
  password: string;
}

export default function AuthForm({
  mode,
  toggle,
}: {
  mode: Mode;
  toggle: () => void;
}) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  // ✅ Validation
  const validate = () => {
    const err: Record<string, string> = {};

    if (!form.email) err.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      err.email = "Enter a valid email address";

    if (!form.password || form.password.length < 6)
      err.password = "Password must be at least 6 characters";

    if (mode === "signup" && !form.name)
      err.name = "Full name is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ✅ Input handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ✅ Submit → Service → Backend
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      if (mode === "login") {
        const data = await AuthService.login({
          email: form.email,
          password: form.password,
        });

        localStorage.setItem("user_nexira", JSON.stringify(data));
        window.location.href = "/dashboard";
      } else {
        const data =await AuthService.signup(form);
        localStorage.setItem("user_nexira", JSON.stringify(data));
        window.location.href = "/dashboard";
         // flip back to login
      }
    } catch (err: any) {
      console.log(err);
    const message =
    err?.response?.message ||
    err?.response?.data?.message ||
    "Authentication failed. Please try again.";

  setErrors({ global: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      key={mode}
      onSubmit={onSubmit}
      initial={{ x: 80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -80, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full md:w-1/2 p-10"
    >
      <div  className="flex flex-col justify-center h-full">
      <h2 className="text-xl font-semibold text-gray-900">
        {mode === "login" ? "Sign in to Nexira" : "Create Nexira account"}
      </h2>

      <div className="mt-6 space-y-4">
        {mode === "signup" && (
          <Field
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
        )}

        <Field
          name="email"
          placeholder="Email address"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <Field
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        {errors.global && (
          <p className="text-sm text-red-500">{errors.global}</p>
        )}

        <button disabled={loading} className="auth-button">
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Sign in securely"
            : "Create account"}
        </button>
      </div>

      <p className="mt-4 text-sm text-gray-600 text-center">
        {mode === "login" ? "New to Nexira?" : "Already registered?"}{" "}
        <button
          type="button"
          onClick={toggle}
          className="text-blue-600 hover:underline"
        >
          {mode === "login" ? "Create account" : "Sign in"}
        </button>
      </p>
      </div>
    </motion.form>
  );
}

interface FieldProps {
  name: keyof FormState;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

function Field({
  name,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
}: FieldProps) {
  return (
    <div>
      <input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        aria-invalid={!!error}
        className={`auth-input ${
          error ? "border-red-400 focus:ring-red-100" : ""
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
