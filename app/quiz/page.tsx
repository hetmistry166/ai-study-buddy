
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Brain,
  Sparkles,
  FileText,
  Clock,
  Trophy,
} from "lucide-react";
import Link from "next/link";

export default function QuizPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState("");
const [questions, setQuestions] = useState<any[]>([]);
const [answers, setAnswers] = useState<{ [key: number]: number }>({});
const [showResults, setShowResults] = useState(false);
const handleGenerateQuiz = async () => {
  if (!file || isLoading) return;

  setIsLoading(true);
  setError("");
  setQuestions([]);

  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/quiz", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to generate quiz.");
    }

    setQuestions(data.questions);
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Something went wrong."
    );
  } finally {
    setIsLoading(false);
  }
};

  return (
    <main className="min-h-screen bg-[#080b16] px-5 py-8 text-white">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-blue-600">
            <Brain size={30} />
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">
            AI Quiz Generator
          </h1>

          <p className="mt-3 text-gray-400">
            Turn your study notes into interactive MCQ quizzes.
          </p>
        </motion.div>

        <div className="rounded-3xl border border-white/10 bg-[#111729] p-6 shadow-2xl md:p-10">

          <div className="mb-8">
            <h2 className="text-xl font-bold">
              Create Your Quiz
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Upload your PDF notes to generate questions.
            </p>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-white/2 p-10 text-center transition hover:border-purple-500/60 hover:bg-purple-500/5">

            <FileText size={38} className="mb-4 text-purple-400" />

            <span className="font-semibold">
              Choose your study PDF
            </span>

            <span className="mt-2 text-xs text-gray-400">
              PDF files only
            </span>

            <input
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => {
                const selectedFile = e.target.files?.[0];

                if (selectedFile?.type === "application/pdf") {
                  setFile(selectedFile);
                } else if (selectedFile) {
                  alert("Please select a PDF file.");
                }
              }}
            />
          </label>

          {file && (
            <div className="mt-5 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
              <p className="font-semibold text-green-400">
                {file.name}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
          )}
          {file && (
  <button
    type="button"
    onClick={handleGenerateQuiz}
    disabled={isLoading}
    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-4 font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
  >
    <Sparkles size={20} />
    {isLoading ? "Generating Quiz..." : "Generate AI Quiz"}
  </button>
)}

{error && (
  <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
    {error}
  </div>
)}

          <div className="mt-8 grid gap-4 md:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-white/3 p-5">
              <Sparkles className="mb-3 text-purple-400" size={24} />
              <h3 className="font-semibold">AI Questions</h3>
              <p className="mt-2 text-xs text-gray-400">
                Automatically generate questions from your notes.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 p-5">
              <Clock className="mb-3 text-blue-400" size={24} />
              <h3 className="font-semibold">Practice Anytime</h3>
              <p className="mt-2 text-xs text-gray-400">
                Test your knowledge whenever you want.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 p-5">
              <Trophy className="mb-3 text-green-400" size={24} />
              <h3 className="font-semibold">Track Your Score</h3>
              <p className="mt-2 text-xs text-gray-400">
                Check your performance after the quiz.
              </p>
            </div>
            {questions.length > 0 && (
  <div className="mt-10 space-y-6">
    <h2 className="text-2xl font-bold text-purple-300">
      Your AI Generated Quiz
    </h2>

    {questions.map((q, index) => (
      <div
        key={index}
        className="rounded-2xl border border-white/10 bg-white/3 p-6"
      >
        <h3 className="mb-5 font-semibold">
          {index + 1}. {q.question}
        </h3>

        <div className="space-y-3">
          {q.options.map((option: string, optionIndex: number) => (
            <button
              key={optionIndex}
              type="button"
              disabled={showResults}
              onClick={() =>
                setAnswers((current) => ({
                  ...current,
                  [index]: optionIndex,
                }))
              }
              className={`w-full rounded-xl border p-4 text-left transition ${
                answers[index] === optionIndex
                  ? "border-purple-500 bg-purple-500/20"
                  : "border-white/10 bg-white/2 hover:border-purple-500/50"
              }`}
            >
              {String.fromCharCode(65 + optionIndex)}. {option}
            </button>
          ))}
        </div>
      </div>
    ))}
    {showResults && (
  <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6">
    <h2 className="text-2xl font-bold text-purple-300">
      Quiz Results
    </h2>

    <p className="mt-4 text-3xl font-bold">
      {questions.filter(
        (q, index) => answers[index] === q.correctAnswer
      ).length} / {questions.length}
    </p>

    <p className="mt-2 text-gray-300">
      Your final score
    </p>

    <div className="mt-6 space-y-4">
      {questions.map((q, index) => (
        <div
          key={index}
          className="rounded-xl border border-white/10 bg-white/3 p-4"
        >
          <p className="font-semibold">
            {index + 1}. {q.question}
          </p>

          <p className="mt-3 text-sm text-green-400">
            Correct answer: {q.options[q.correctAnswer]}
          </p>

          <p className="mt-2 text-sm text-gray-400">
            Explanation: {q.explanation}
          </p>
        </div>
      ))}
    </div>

    <button
      type="button"
      onClick={() => {
        setAnswers({});
        setShowResults(false);
        setQuestions([]);
        setFile(null);
      }}
      className="mt-6 w-full rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-4 font-semibold hover:opacity-90"
    >
      Create Another Quiz
    </button>
  </div>
)}

{showResults && (
  <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6">
    <h2 className="text-2xl font-bold text-purple-300">
      Quiz Results
    </h2>

    <p className="mt-3 text-xl font-semibold">
      Your Score:{" "}
      {questions.filter(
        (q, index) => answers[index] === q.correctAnswer
      ).length}{" "}
      / {questions.length}
    </p>

    <div className="mt-6 space-y-4">
      {questions.map((q, index) => (
        <div
          key={index}
          className="rounded-xl border border-white/10 bg-white/3 p-4"
        >
          <p className="font-semibold">
            {index + 1}. {q.question}
          </p>

          <p className="mt-3 text-sm text-green-400">
            Correct Answer: {q.options[q.correctAnswer]}
          </p>

          <p className="mt-2 text-sm text-gray-300">
            Explanation: {q.explanation}
          </p>
        </div>
      ))}
    </div>
  </div>
)}

    {!showResults && (
      <button
        type="button"
        onClick={() => setShowResults(true)}
        disabled={Object.keys(answers).length !== questions.length}
        className="w-full rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-4 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
      >
        Submit Quiz
      </button>
    )}
  </div>
)}

          </div>
        </div>
      </div>
    </main>
  );
}
