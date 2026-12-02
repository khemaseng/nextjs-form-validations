"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface LoginRequestType {
  email: string;
  password: string;
}

function toErrorText(err: unknown): string {
  if (!err) return "";
  if (typeof err === "string") return err;
  if (typeof err === "object") {
    const obj = err as { message?: unknown; description?: unknown };
    if (typeof obj.description === "string") return obj.description;
    if (typeof obj.message === "string") return obj.message;
    return JSON.stringify(err);
  }
  return String(err);
}

export default function LoginFormComponent() {
  const router = useRouter();
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginRequestType>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onHandleLoginForm = async (e: LoginRequestType) => {
    setStatusMessage("");
    setIsError(false);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(e),
      });

      const responseData = await response.json();
      console.log("===> UserLoginData:", responseData);

      if (!response.ok) {
        setIsError(true);
        setStatusMessage(
          toErrorText(responseData?.message) ||
            toErrorText(responseData?.error) ||
            "Invalid email or password."
        );
        return;
      }

      setIsError(false);
      setStatusMessage("Login successful! Redirecting to dashboard...");
      router.push("/dashboard");
      router.refresh();
    } catch (error: unknown) {
      console.log("Login Error:", error);
      setIsError(true);
      setStatusMessage(toErrorText(error) || "Network error during login.");
    }
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1.5">
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Login to your account
        </h3>
        <p className="text-sm text-zinc-500">
          Enter your email and password below to login
        </p>
      </div>

      {statusMessage && (
        <div
          className={`mb-4 rounded-md border p-3 text-xs ${
            isError
              ? "border-red-300 bg-red-50 text-red-700"
              : "border-emerald-300 bg-emerald-50 text-emerald-700"
          }`}
        >
          {statusMessage}
        </div>
      )}

      <form
        className="space-y-4"
        onSubmit={handleSubmit(onHandleLoginForm)}
      >
        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium leading-none text-zinc-950"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="m@example.com"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && (
            <p className="text-xs text-red-500">
              {toErrorText(errors.email.message)}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium leading-none text-zinc-950"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && (
            <p className="text-xs text-red-500">
              {toErrorText(errors.password.message)}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 disabled:opacity-50"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-zinc-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-zinc-950 hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
}