"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";

const SignupPage = () => {
  const [form, setForm] = useState({
    Username: "",
    Password: "",
    Email: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "/";

    try {
      const res = await fetch(`${baseUrl}api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();

      if (result.success) {
        login(result.authToken, form.Username);
        toast.success("Account created successfully!");
        router.push("/");
      } else {
        toast.error(result.message || "Could not sign up.");
      }
    } catch (error) {
      console.error("Signup failed:", error);
      toast.error("Network error. Could not sign up.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[85vh] px-4 py-4 selection:bg-tomato selection:text-white mt-12">
      <div className="ticket rounded-ticket w-full max-w-sm p-6 bg-char-deep/60 backdrop-blur-md border border-flour/25 shadow-2xl relative overflow-hidden group transition-all duration-300 hover:border-tomato/40">
        
        {/* Subtle decorative background glow */}
        <div className="absolute -top-12 -right-12 w-24 h-24 bg-tomato/10 rounded-full blur-xl pointer-events-none transition-all duration-500 group-hover:bg-tomato/15" />
        
        {/* Header Section */}
        <div className="flex flex-col items-center justify-center gap-2 mb-6">
          <div className="stamp w-10 h-10 text-tomato text-[11px] font-display flex items-center justify-center border-2 border-dashed border-tomato/40 rounded-full bg-tomato/5">
            PV
          </div>
          <div className="text-center">
            <h1 className="font-display text-xl tracking-widest text-flour font-bold uppercase">
              PIZAVIZA
            </h1>
            <p className="text-[11px] text-flour-dim/60 mt-0.5 tracking-wider">
              Create an account to order fresh slices
            </p>
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-flour-dim/80 tracking-wide ml-1">
              Username
            </label>
            <input
              type="text"
              name="Username"
              value={form.Username}
              onChange={handleChange}
              placeholder="pizza_king"
              required
              className="h-10 px-3 rounded-ticket bg-char-deep border border-flour/20 text-flour placeholder:text-flour-dim/40 focus:border-tomato focus:ring-1 focus:ring-tomato outline-none transition-all duration-200"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-flour-dim/80 tracking-wide ml-1">
              Email Address
            </label>
            <input
              type="email"
              name="Email"
              value={form.Email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="h-10 px-3 rounded-ticket bg-char-deep border border-flour/20 text-flour placeholder:text-flour-dim/40 focus:border-tomato focus:ring-1 focus:ring-tomato outline-none transition-all duration-200"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-flour-dim/80 tracking-wide ml-1">
              Password
            </label>
            <input
              type="password"
              name="Password"
              value={form.Password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="h-10 px-3 rounded-ticket bg-char-deep border border-flour/20 text-flour placeholder:text-flour-dim/40 focus:border-tomato focus:ring-1 focus:ring-tomato outline-none transition-all duration-200"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch justify-between mt-3 gap-2.5">
            <Button 
              type="submit" 
              disabled={isSubmitting} 
              className="flex-1 h-10 text-sm font-semibold tracking-wide transition-transform active:scale-[0.98]"
            >
              {isSubmitting ? "Signing up…" : "Sign up"}
            </Button>
            <Link
              href="/login"
              className="flex-1 h-10 flex items-center justify-center text-center text-xs font-medium text-flour-dim hover:text-tomato border border-flour/20 hover:border-tomato/50 bg-flour/[0.02] hover:bg-tomato/[0.02] rounded-ticket transition-all duration-200"
            >
              Already a user?
            </Link>
          </div>
        </form>

      </div>
    </div>
  );
};

export default SignupPage;