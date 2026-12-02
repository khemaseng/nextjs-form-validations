"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface RegisterRequestType {
  username: string;
  phoneNumber: string;
  address: {
    addressLine1: string;
    addressLine2: string;
    road: string;
    linkAddress: string;
  };
  email: string;
  password: string;
  confirmPassword: string;
  profile: string;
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

export default function RegisterFormComponent() {
  const router = useRouter();
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterRequestType>({
    defaultValues: {
      username: "istad",
      phoneNumber: "",
      address: {
        addressLine1: "",
        addressLine2: "",
        road: "",
        linkAddress: "",
      },
      email: "",
      password: "",
      confirmPassword: "",
      profile:
        "https://i.pinimg.com/736x/f7/34/a7/f734a768d85c2a743c35d667e3cde441.jpg",
    },
  });

  const onHandleRegisterForm = async (e: RegisterRequestType) => {
    setStatusMessage("");
    setIsError(false);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(e),
      });

      const responseData = await response.json();
      console.log("===> UserRegisterData: ", responseData);

      if (!response.ok) {
        setIsError(true);
        setStatusMessage(
          toErrorText(responseData?.message) ||
            toErrorText(responseData?.error) ||
            "Registration failed. Please check your details.",
        );
        return;
      }

      setIsError(false);
      setStatusMessage("Registration successful! Redirecting to login...");
      router.push("/login");
    } catch (error: unknown) {
      console.log("Register Error:", error);
      setIsError(true);
      setStatusMessage(
        toErrorText(error) || "Network error during registration.",
      );
    }
  };

  const onError = (err: unknown) => {
    console.log("===> Validation Blocked Register:", err);
    setIsError(true);
    setStatusMessage("Please fix the form errors below.");
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1.5">
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Create an account
        </h3>
        <p className="text-sm text-zinc-500">
          Enter your details below to register your account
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
        onSubmit={handleSubmit(onHandleRegisterForm, onError)}
      >
        {/* Username */}
        <div className="space-y-2">
          <label
            htmlFor="username"
            className="text-sm font-medium leading-none text-zinc-950"
          >
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="johndoe"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("username", {
              required: "Username is required",
              minLength: {
                value: 3,
                message: "Username must be at least 3 characters",
              },
            })}
          />
          {errors.username && (
            <p className="text-xs text-red-500">
              {toErrorText(errors.username.message)}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="space-y-2">
          <label
            htmlFor="phoneNumber"
            className="text-sm font-medium leading-none text-zinc-950"
          >
            Phone Number
          </label>
          <input
            id="phoneNumber"
            type="tel"
            placeholder="+855 12 345 678"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("phoneNumber", {
              required: "Phone number is required",
            })}
          />
          {errors.phoneNumber && (
            <p className="text-xs text-red-500">
              {toErrorText(errors.phoneNumber.message)}
            </p>
          )}
        </div>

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
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
          />
          {errors.password && (
            <p className="text-xs text-red-500">
              {toErrorText(errors.password.message)}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label
            htmlFor="confirmPassword"
            className="text-sm font-medium leading-none text-zinc-950"
          >
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("confirmPassword", {
              required: "Confirm password is required",
              validate: (value) =>
                value === watch("password") || "Passwords do not match",
            })}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-red-500">
              {toErrorText(errors.confirmPassword.message)}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 disabled:opacity-50"
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-zinc-950 hover:underline"
        >
          Login
        </Link>
      </p>
    </div>
  );
}
