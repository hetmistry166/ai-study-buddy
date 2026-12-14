
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  ArrowLeft,
  Save,
  Loader2,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [newPassword, setNewPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [passwordMessage, setPasswordMessage] = useState("");
const [passwordError, setPasswordError] = useState("");
const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.push("/login");
        return;
      }

      setEmail(data.user.email || "");
      setName(data.user.user_metadata?.full_name || "");
      setLoading(false);
    };

    loadProfile();
  }, [router]);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    const supabase = createClient();

    const { error } = await supabase.auth.updateUser({
      data: { full_name: name },
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage("Profile updated successfully!");
    }

    setSaving(false);
  };

const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setPasswordMessage("");
  setPasswordError("");

  if (newPassword.length < 8) {
    setPasswordError("Password must be at least 8 characters.");
    return;
  }

  if (newPassword !== confirmPassword) {
    setPasswordError("Passwords do not match.");
    return;
  }

  setChangingPassword(true);

  const supabase = createClient();

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    setPasswordError(error.message);
  } else {
    setPasswordMessage("Password changed successfully!");
    setNewPassword("");
    setConfirmPassword("");
  }

  setChangingPassword(false);
};


  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090f] flex items-center justify-center text-purple-400">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#09090f] px-5 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-400">
            Account Settings
          </p>
          <h1 className="text-4xl font-bold">My Profile</h1>
          <p className="mt-2 text-gray-400">
            Manage your personal information and account details.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/4 p-6 shadow-2xl sm:p-8">
          <div className="mb-8 flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-blue-600 text-3xl font-bold shadow-lg shadow-purple-500/20">
              {name.trim().charAt(0).toUpperCase() || "U"}
            </div>

            <div>
              <h2 className="text-xl font-semibold">
                {name || "Your Profile"}
              </h2>
              <p className="mt-1 text-sm text-gray-400">{email}</p>
            </div>
          </div>

          <div className="mb-6 border-t border-white/10" />

          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Full Name
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11111b] px-4">
                <User size={19} className="text-purple-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full bg-transparent py-4 text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Email Address
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11111b] px-4 opacity-70">
                <Mail size={19} className="text-purple-400" />
                <input
                  type="email"
                  value={email}
                  readOnly
                  className="w-full bg-transparent py-4 text-white outline-none"
                />
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Your registered email address cannot be edited here.
              </p>
            </div>

            {message && (
              <p className="rounded-xl border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400">
                {message}
              </p>
            )}

            {error && (
              <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-purple-600 to-blue-600 py-4 font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <Loader2 size={19} className="animate-spin" />
              ) : (
                <Save size={19} />
              )}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        

<div className="mt-10 border-t border-white/10 pt-8">
  <div className="mb-6">
    <h2 className="text-xl font-semibold">Change Password</h2>
    <p className="mt-2 text-sm text-gray-400">
      Update your account password securely.
    </p>
  </div>

  <form onSubmit={handleChangePassword} className="space-y-5">
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-300">
        New Password
      </label>
      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11111b] px-4">
        <Lock size={19} className="text-purple-400" />
        <input
          type={showPassword ? "text" : "password"}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Enter new password"
          required
          className="w-full bg-transparent py-4 text-white outline-none"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="text-gray-400 hover:text-white"
        >
          {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-gray-300">
        Confirm New Password
      </label>
      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11111b] px-4">
        <Lock size={19} className="text-purple-400" />
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm new password"
          required
          className="w-full bg-transparent py-4 text-white outline-none"
        />
      </div>
    </div>

    {passwordMessage && (
      <p className="rounded-xl bg-green-500/10 p-3 text-sm text-green-400">
        {passwordMessage}
      </p>
    )}

    {passwordError && (
      <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
        {passwordError}
      </p>
    )}

    <button
      type="submit"
      disabled={changingPassword}
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 py-4 font-semibold text-purple-300 transition hover:bg-purple-500/20 disabled:opacity-60"
    >
      {changingPassword ? (
        <Loader2 size={19} className="animate-spin" />
      ) : (
        <Lock size={19} />
      )}
      {changingPassword ? "Updating..." : "Update Password"}
    </button>
  </form>
</div>

        </div>
      </div>
    </main>
  );
}
