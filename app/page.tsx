
"use client";

import { motion } from "framer-motion";
import Link from "next/link"; 

import {
  BookOpen,
  Brain,
  LayoutDashboard,
  MessageCircle,
  FileText,
  Layers,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowRight,
  Sparkles,
  Clock,
  Flame,
  Target,
  GraduationCap,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";


const activities = [
  {
    title: "Introduction to Data Science",
    type: "PDF Summary",
    time: "Today",
    icon: FileText,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Software Engineering Quiz",
    type: "AI Quiz",
    time: "Yesterday",
    icon: Brain,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    title: "Operating System Notes",
    type: "Flashcards",
    time: "2 days ago",
    icon: Layers,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
];

export default function Home() {
  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070711] text-white selection:bg-violet-500/30">
  <div className="pointer-events-none fixed -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
  <div className="pointer-events-none fixed -right-40 top-80 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="flex min-h-screen">
        {/* Mobile Navigation */}
<div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#0b0b16]/95 p-3 backdrop-blur-xl lg:hidden">
  <div className="grid grid-cols-4 gap-2">
    {[
      { name: "Chat", href: "/chat", icon: MessageCircle },
      { name: "Notes", href: "/upload", icon: FileText },
      { name: "Quiz", href: "/quiz", icon: Brain },
      { name: "Cards", href: "/flashcards", icon: Layers },
    ].map((item) => {
      const Icon = item.icon;

      return (
        <Link
          key={item.name}
          href={item.href}
          className="flex flex-col items-center gap-1 rounded-xl p-2 text-gray-400 transition hover:bg-violet-500/10 hover:text-violet-300"
        >
          <Icon size={21} />
          <span className="text-xs font-medium">{item.name}</span>
        </Link>
      );
    })}
  </div>
</div>
        {/* Sidebar */}
        <aside className="hidden w-72 shrink-0 border-r border-white/6 bg-[#0b0b16]/90 p-6 backdrop-blur-2xl lg:flex lg:flex-col">
          <div className="mb-12 flex items-center gap-3">
            <div className="rounded-2xl bg-linear-to-br from-violet-500 via-purple-500 to-blue-500 p-3 shadow-lg shadow-violet-500/30 ring-1 ring-white/20">
              <GraduationCap size={25} />
            </div>
            <div>
              <h1 className="text-xl font-bold">StudyBuddy</h1>
              <p className="text-xs text-gray-500">AI Learning Assistant</p>
            </div>
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
            Workspace
          </p>

          <nav className="space-y-2.5">
            <div className="flex items-center gap-3 rounded-xl border border-violet-400/20 bg-linear-to-r from-violet-500/20 to-blue-500/10 px-4 py-3 text-violet-200 shadow-lg shadow-violet-950/20">
              <LayoutDashboard size={19} />
              <span className="text-sm font-medium">Dashboard</span>
            </div>

            {[
  [MessageCircle, "AI Chat", "/chat"],
  [FileText, "My Documents", "/upload"],
  [Brain, "AI Quizzes", "/quiz"],
  [Layers, "Flashcards", "/flashcards"],
].map(([Icon, label, href]: any) => (
  <Link
    href={href}
    key={label}
   className="group flex items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-gray-400 transition-all duration-300 hover:border-violet-400/10 hover:bg-violet-500/10 hover:text-violet-200"
  >
    <Icon size={19} />
    <span className="text-sm">{label}</span>
  </Link>
))}
          </nav>

          <div className="mt-auto space-y-3">
            <div className="rounded-2xl border border-violet-500/20 bg-violet-500/10 p-4">
              <Sparkles className="mb-3 text-violet-400" size={22} />
              <p className="font-semibold">Study smarter!</p>
              <p className="mt-1 text-xs leading-5 text-gray-400">
                Your AI learning companion is ready to help.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-3 py-3 text-gray-400">
              <Settings size={19} />
              <span className="text-sm">Settings</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1">
          {/* Top Navigation */}
         <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/6 bg-[#070711]/80 px-5 py-5 backdrop-blur-2xl md:px-10">
            <div>
              <h2 className="text-lg font-semibold">Dashboard</h2>
              <p className="text-xs text-gray-500">
                Your personal learning space
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="rounded-xl border border-white/10 p-2.5 text-gray-400 hover:bg-white/5">
                <Search size={19} />
              </button>
            
<button className="rounded-xl border border-white/10 p-2.5 text-gray-400 hover:bg-white/5">
  <Bell size={19} />
</button>
<Link
  href="/profile"
  title="My Profile"
  className="rounded-xl border border-white/10 px-3 py-2.5 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-400"
>
  My Profile
</Link>

<button
  onClick={handleLogout}
  title="Logout"
  className="rounded-xl border border-white/10 p-2.5 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
>
  <LogOut size={19} />
</button>

<div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-blue-500 font-bold">
  S
</div>

            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-10 p-5 md:p-10 lg:p-12">
            {/* Welcome Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="group relative overflow-hidden rounded-4xl border border-violet-400/20 bg-linear-to-br from-[#281653] via-[#17152f] to-[#101b35] p-8 shadow-2xl shadow-violet-950/30 transition-all duration-500 hover:border-violet-400/40 md:p-12"
            >
              <div className="relative z-10 max-w-2xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-xs text-violet-200">
                  <Sparkles size={14} />
                  AI POWERED LEARNING
                </div>

                <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight md:text-6xl">
                  Learn smarter.
                  <br />
                  <span className="bg-linear-to-r from-violet-300 via-fuchsia-300 to-blue-300 bg-clip-text text-transparent">
  Achieve more.
</span>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-8 text-gray-300/90 md:text-base">
                  Turn your notes into knowledge. Chat with AI, create quizzes,
                  and make every study session count.
                </p>
                <Link
  href="/chat"
 className="mt-8 inline-flex items-center gap-3 rounded-xl bg-linear-to-r from-violet-300 to-blue-300 px-7 py-3.5 text-sm font-extrabold text-[#100d20] shadow-xl shadow-violet-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-500/40"
>
  Start Learning
  <ArrowRight size={17} />
</Link>

              
              </div>

              <div className="absolute -right-10 -top-16 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
              <div className="absolute -bottom-24 right-40 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

              <Brain
                className="absolute bottom-8 right-10 hidden text-white/10 md:block"
                size={180}
              />
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                [BookOpen, "12", "Study Sessions", "text-blue-400", "bg-blue-500/10"],
                [Clock, "8.5 hrs", "Learning Time", "text-purple-400", "bg-purple-500/10"],
                [Flame, "5 Days", "Study Streak", "text-orange-400", "bg-orange-500/10"],
                [Target, "85%", "Quiz Accuracy", "text-green-400", "bg-green-500/10"],
              ].map(([Icon, value, label, color, bg]: any, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group rounded-2xl border border-white/[0.07] bg-linear-to-br from-[#151525] to-[#0e0e19] p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:shadow-xl hover:shadow-violet-950/20"
                >
                  <div className={`mb-5 inline-flex rounded-2xl p-3.5 ${bg} ${color} shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={21} />
                  </div>
                  <h3 className="text-2xl font-bold">{value}</h3>
                  <p className="mt-1 text-sm text-gray-500">{label}</p>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div>
              <div className="mb-5">
                <h2 className="text-2xl font-extrabold tracking-tight text-white">
  Quick Actions
</h2>
                <p className="mt-1 text-sm text-gray-500">
                  What would you like to do today?
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
  [MessageCircle, "Chat with AI", "Ask anything and understand difficult topics.", "from-violet-500 to-purple-600", "/chat"],
  [FileText, "Upload Notes", "Turn your study documents into knowledge.", "from-blue-500 to-cyan-600", "/upload"],
  [Brain, "Generate Quiz", "Test your knowledge with AI questions.", "from-pink-500 to-rose-600", "/quiz"],
  [Layers, "Create Flashcards", "Turn your PDF notes into interactive flashcards.", "from-purple-500 to-pink-600", "/flashcards"],
].map(([Icon, title, description, gradient, href]: any) => (
                  <motion.div whileHover={{ y: -5 }} key={title}>
  <Link
    href={href}
   className="group block h-full rounded-2xl border border-white/[0.07] bg-linear-to-br from-[#171728] to-[#0d0d19] p-6 text-left shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-2 hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-950/30"
  >
                    <div className={`mb-6 inline-flex rounded-2xl bg-linear-to-br ${gradient} p-4 shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <Icon size={23} />
                    </div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      {description}
                    </p>
                    <div className="mt-5 flex items-center gap-2 text-sm text-violet-300">
                      Get Started <ArrowRight size={15} />
                    </div>
                   </Link>
</motion.div>
))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="rounded-3xl border border-white/[0.07] bg-linear-to-br from-[#151525] to-[#0c0c17] p-7 shadow-xl shadow-black/20">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-white">
  Recent Activity
</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Continue where you left off
                  </p>
                </div>
                <button className="text-sm text-violet-300 hover:text-violet-200">
                  View All
                </button>
              </div>

              <div className="space-y-5">
                {activities.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div
                      key={activity.title}
                     className="group flex items-center gap-4 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:border-white/6 hover:bg-white/3"
                    >
                      <div className={`rounded-xl p-3 ${activity.bg} ${activity.color}`}>
                        <Icon size={21} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-semibold">
                          {activity.title}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          {activity.type}
                        </p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {activity.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <footer className="pb-5 text-center text-xs text-gray-600">
              StudyBuddy AI · Your journey to smarter learning.
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
