"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, Mail, Lock, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");
const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setLoading(true);
  setError("");
  setSuccess("");

  const supabase = createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name,
      },
    },
  });

  if (error) {
    setError(error.message);
  } else if (data.user) {
    setSuccess(
      "Account created! Please check your email to verify your account."
    );
    setName("");
    setEmail("");
    setPassword("");
  }

  setLoading(false);
};
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070711] px-5 py-10 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#11111f] p-8 shadow-2xl shadow-violet-950/30">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500 to-blue-500">
            <GraduationCap size={30} />
          </div>

          <h1 className="text-3xl font-extrabold">Create Account</h1>
          <p className="mt-2 text-sm text-gray-400">
            Start your smarter learning journey.
          </p>
        </div>   
        {error && (
  <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
    {error}
  </div>
)}

{success && (
  <div className="mb-4 rounded-xl border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400">
    {success}
  </div>
)}

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">Full Name</label>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4">
              <User size={18} className="text-gray-400" />
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-transparent py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Email</label>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4">
              <Mail size={18} className="text-gray-400" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-transparent py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Password</label>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4">
              <Lock size={18} className="text-gray-400" />
              <input
                required
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full bg-transparent py-3 outline-none"
              />
            </div>
          </div>

          <button
  type="submit"
  disabled={loading}
  className="w-full rounded-xl bg-linear-to-r from-violet-500 to-blue-500 py-3.5 font-bold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
>
  {loading ? "Creating Account..." : "Create Account"}
</button>

          
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-violet-400 hover:text-violet-300">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}