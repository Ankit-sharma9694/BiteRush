"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";

const LoginPage = () => {
  const [form, setForm] = useState({ Username: "", Password: "" });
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
      const res = await fetch(`${baseUrl}api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();

      if (result.success) {
        login(result.authToken, form.Username);
        toast.success("Logged in successfully!");
        router.push("/");
      } else {
        toast.error(result.message || "Invalid credentials. Please try again.");
      }
    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Network error. Could not log in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[85vh] px-4 py-4 selection:bg-tomato selection:text-white mt-12">
      <div className="ticket rounded-ticket w-full max-w-sm p-8 bg-char-deep/40 backdrop-blur-md border border-flour/10 shadow-2xl relative overflow-hidden group transition-all duration-300 hover:border-flour/30">
        
    
        <div className="absolute -top-12 -right-12 w-24 h-24 bg-tomato/10 rounded-full blur-xl pointer-events-none transition-all duration-500 group-hover:bg-tomato/15" />
        
        {/* Header Section */}
        <div className="flex flex-col items-center justify-center gap-3 mb-8">
          <div className="stamp w-12 h-12 text-tomato text-xs font-display flex items-center justify-center border-2 border-dashed border-tomato/40 rounded-full bg-tomato/5 animate-pulse">
            PV
          </div>
          <div className="text-center">
            {/* Changed from text-flour to crisp text-white */}
            <h1 className="font-display text-2xl tracking-widest text-white font-bold uppercase">
              PIZAVIZA
            </h1>
        
            <p className="text-xs text-zinc-300 mt-1 tracking-wider text-white">
              Enter your credentials to access your account
            </p>
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
           
            <label className="text-xs font-medium text-zinc-200 tracking-wide ml-1">
              Username
            </label>
            <input
              type="text"
              name="Username"
              value={form.Username}
              onChange={handleChange}
              placeholder="e.g., pizza_lover"
              required
         
              className="h-11 px-3.5 rounded-ticket bg-char-deep border border-flour/20 text-white placeholder:text-zinc-500 focus:border-tomato focus:ring-1 focus:ring-tomato outline-none transition-all duration-200"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            {/* Swapped text-flour-dim/80 for a more prominent text-zinc-200 */}
            <label className="text-xs font-medium text-zinc-200 tracking-wide ml-1">
              Password
            </label>
            <input
              type="password"
              name="Password"
              value={form.Password}
              onChange={handleChange}
              placeholder="••••••••"
              required
             
              className="h-11 px-3.5 rounded-ticket bg-char-deep border border-flour/20 text-white placeholder:text-zinc-500 focus:border-tomato focus:ring-1 focus:ring-tomato outline-none transition-all duration-200"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch justify-between mt-4 gap-3">
            <Button 
              type="submit" 
              disabled={isSubmitting} 
              className="flex-1 h-11 text-sm font-semibold tracking-wide text-white transition-transform active:scale-[0.98]"
            >
              {isSubmitting ? "Logging in…" : "Log in"}
            </Button>
            <Link
              href="/signup"
      
              className="flex-1 h-11 flex items-center justify-center text-center text-sm font-medium text-zinc-200 hover:text-tomato border border-flour/15 hover:border-tomato/40 bg-flour/[0.02] hover:bg-tomato/[0.02] rounded-ticket transition-all duration-200"
            >
              New user?
            </Link>
          </div>
        </form>

      </div>
    </div>
  );
};

export default LoginPage;