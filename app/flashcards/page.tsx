
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Layers,
  Sparkles,
  FileText,
  Brain,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

export default function FlashcardsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [cards, setCards] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [learnedCards, setLearnedCards] = useState<number[]>([]);

const handleGenerateCards = async () => {
  if (!file) {
    setError("Please upload a PDF first.");
    return;
  }

  setIsLoading(true);
  setError("");

  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/flashcards", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to generate flashcards.");
    }

    setCards(data.cards);
    setCurrentIndex(0);
    setShowAnswer(false);
    setLearnedCards([]);
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Something went wrong. Please try again."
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
            <Layers size={30} />
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">
            AI Flashcard Generator
          </h1>

          <p className="mt-3 text-gray-400">
            Turn your study notes into smart interactive flashcards.
          </p>
        </motion.div>

        <div className="rounded-3xl border border-white/10 bg-[#111729] p-6 shadow-2xl md:p-10">
          <h2 className="text-xl font-bold">Create Your Flashcards</h2>

          <p className="mt-2 text-sm text-gray-400">
            Upload your PDF notes to generate flashcards automatically.
          </p>

          <label className="mt-8 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-white/2 p-10 text-center transition hover:border-purple-500/60 hover:bg-purple-500/5">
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
                  setError("");
                } else if (selectedFile) {
                  setError("Please select a PDF file.");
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
  onClick={handleGenerateCards}
  disabled={isLoading}
  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-4 font-semibold transition hover:opacity-90 disabled:opacity-50"
>
              <Sparkles size={20} />
              {isLoading ? "Generating Flashcards..." : "Generate AI Flashcards"}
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
              <h3 className="font-semibold">AI Generated</h3>
              <p className="mt-2 text-xs text-gray-400">
                Create useful flashcards from your notes.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 p-5">
              <Brain className="mb-3 text-blue-400" size={24} />
              <h3 className="font-semibold">Active Learning</h3>
              <p className="mt-2 text-xs text-gray-400">
                Test your memory with interactive cards.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 p-5">
              <Layers className="mb-3 text-green-400" size={24} />
              <h3 className="font-semibold">Track Progress</h3>
              <p className="mt-2 text-xs text-gray-400">
                Keep track of the cards you have learned.
              </p>
            </div>
          </div>

          {cards.length > 0 && (
            <div className="mt-10 border-t border-white/10 pt-8">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">Your Flashcards</h2>
                <span className="text-sm text-purple-400">
                  Card {currentIndex + 1} of {cards.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowAnswer(!showAnswer)}
                className="min-h-64 w-full rounded-3xl border border-purple-500/30 bg-linear-to-br from-purple-600/20 to-blue-600/20 p-8 text-center transition hover:border-purple-400"
              >
                <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-purple-300">
                  {showAnswer ? "Answer" : "Question"}
                </p>

                <p className="text-xl font-semibold leading-relaxed">
                  {showAnswer
                    ? cards[currentIndex].answer
                    : cards[currentIndex].question}
                </p>

                <p className="mt-8 text-xs text-gray-400">
                  Click the card to {showAnswer ? "see question" : "reveal answer"}
                </p>
              </button>
              
              <div className="mt-6 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => {
                    setCurrentIndex(currentIndex - 1);
                    setShowAnswer(false);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={currentIndex === cards.length - 1}
                  onClick={() => {
                    setCurrentIndex(currentIndex + 1);
                    setShowAnswer(false);
                  }}
                  className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!learnedCards.includes(currentIndex)) {
                    setLearnedCards([...learnedCards, currentIndex]);
                  }
                }}
                disabled={learnedCards.includes(currentIndex)}
                className="mt-6 w-full rounded-xl border border-green-500/30 bg-green-500/10 px-5 py-3 font-semibold text-green-400 transition hover:bg-green-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {learnedCards.includes(currentIndex)
                  ? "✓ Learned"
                  : "Mark as Learned"}
              </button>

              <p className="mt-4 text-center text-sm text-gray-400">
                Learned {learnedCards.length} of {cards.length} cards
              </p>

              <button
                type="button"
                onClick={() => {
                  setCurrentIndex(0);
                  setShowAnswer(false);
                  setLearnedCards([]);
                }}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/10"
              >
                <RotateCcw size={17} />
                Reset Flashcards
              </button>


   
            </div>
          )}

        </div>
      </div>
    </main>
  );
}
