
"use client";

import { motion } from "framer-motion";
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
} from "lucide-react";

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
  return (
    <main className="min-h-screen bg-[#09090f] text-white">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0d0d16] p-6 lg:flex lg:flex-col">
          <div className="mb-12 flex items-center gap-3">
            <div className="rounded-xl bg-linear-to-br from-violet-500 to-blue-500 p-2.5">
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

          <nav className="space-y-2">
            <div className="flex items-center gap-3 rounded-xl bg-violet-500/15 px-4 py-3 text-violet-300">
              <LayoutDashboard size={19} />
              <span className="text-sm font-medium">Dashboard</span>
            </div>

            {[
              [MessageCircle, "AI Chat"],
              [FileText, "My Documents"],
              [Brain, "AI Quizzes"],
              [Layers, "Flashcards"],
            ].map(([Icon, label]: any) => (
              <div
                key={label}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <Icon size={19} />
                <span className="text-sm">{label}</span>
              </div>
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
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-5 md:px-10">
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
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-blue-500 font-bold">
                S
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-8 p-5 md:p-10">
            {/* Welcome Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-linear-to-br from-[#211447] via-[#17152f] to-[#101b35] p-7 md:p-10"
            >
              <div className="relative z-10 max-w-2xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-xs text-violet-200">
                  <Sparkles size={14} />
                  AI POWERED LEARNING
                </div>

                <h1 className="text-3xl font-bold leading-tight md:text-5xl">
                  Learn smarter.
                  <br />
                  <span className="text-violet-300">Achieve more.</span>
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-7 text-gray-300 md:text-base">
                  Turn your notes into knowledge. Chat with AI, create quizzes,
                  and make every study session count.
                </p>

                <button className="mt-7 flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#17132c] transition hover:bg-violet-100">
                  Start Learning
                  <ArrowRight size={17} />
                </button>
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
                  className="rounded-2xl border border-white/10 bg-[#11111b] p-5"
                >
                  <div className={`mb-5 inline-flex rounded-xl p-3 ${bg} ${color}`}>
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
                <h2 className="text-xl font-bold">Quick Actions</h2>
                <p className="mt-1 text-sm text-gray-500">
                  What would you like to do today?
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                  [MessageCircle, "Chat with AI", "Ask anything and understand difficult topics.", "from-violet-500 to-purple-600"],
                  [FileText, "Upload Notes", "Turn your study documents into knowledge.", "from-blue-500 to-cyan-600"],
                  [Brain, "Generate Quiz", "Test your knowledge with AI questions.", "from-pink-500 to-rose-600"],
                ].map(([Icon, title, description, gradient]: any) => (
                  <motion.button
                    whileHover={{ y: -5 }}
                    key={title}
                    className="group rounded-2xl border border-white/10 bg-[#11111b] p-5 text-left transition hover:border-violet-400/40"
                  >
                    <div className={`mb-5 inline-flex rounded-xl bg-linear-to-br ${gradient} p-3`}>
                      <Icon size={23} />
                    </div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      {description}
                    </p>
                    <div className="mt-5 flex items-center gap-2 text-sm text-violet-300">
                      Get Started <ArrowRight size={15} />
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="rounded-2xl border border-white/10 bg-[#11111b] p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Recent Activity</h2>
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
                      className="flex items-center gap-4 border-b border-white/5 pb-5 last:border-0 last:pb-0"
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
