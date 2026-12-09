
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  Sparkles,
  ArrowLeft,
  FileCheck,
  Trash2,
  BookOpen,
} from "lucide-react";
import Link from "next/link";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
const [summary, setSummary] = useState("");
const [error, setError] = useState("");

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      alert("Please select a PDF file.");
      return;
    }

    setFile(selectedFile);
  };

const handleSummarize = async () => {
  if (!file || isLoading) return;

  setIsLoading(true);
  setSummary("");
  setError("");

  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/summarize", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to summarize PDF.");
    }

    setSummary(data.summary);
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
            <BookOpen size={30} />
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">
            Upload Your Study Notes
          </h1>

          <p className="mt-3 text-gray-400">
            Upload your PDF and let StudyBuddy turn it into easy study material.
          </p>
        </motion.div>

        <div className="rounded-3xl border border-white/10 bg-[#111729] p-6 shadow-2xl md:p-10">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFile(e.dataTransfer.files[0]);
            }}
            onClick={() =>
              document.getElementById("pdfInput")?.click()
            }
            className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition md:p-16 ${
              isDragging
                ? "border-purple-400 bg-purple-500/10"
                : "border-white/20 bg-white/2 hover:border-purple-500/60 hover:bg-purple-500/5"
            }`}
          >
            <input
              id="pdfInput"
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />

            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
              <Upload size={36} />
            </div>

            <h2 className="text-xl font-bold">
              Drop your PDF here
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Or click to browse files from your computer
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold hover:bg-purple-500">
              <Upload size={17} />
              Choose PDF File
            </div>

            <p className="mt-5 text-xs text-gray-500">
              PDF files only
            </p>
          </div>

          {file && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-green-500/20 bg-green-500/5 p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-xl bg-green-500/10 p-3 text-green-400">
                  <FileCheck size={24} />
                </div>

                <div className="min-w-0">
                  <p className="truncate font-semibold">{file.name}</p>
                  <p className="text-xs text-gray-400">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setFile(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 size={19} />
              </button>
            </motion.div>
          )}
             {file && (
  <button
    type="button"
    onClick={handleSummarize}
    disabled={isLoading}
    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-4 font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
  >
    <Sparkles size={20} />
    {isLoading ? "Generating Summary..." : "Generate AI Summary"}
  </button>
)}

{error && (
  <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
    {error}
  </div>
)}

{summary && (
  <div className="mt-6 rounded-2xl border border-purple-500/30 bg-purple-500/5 p-6">
    <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-purple-300">
      <Sparkles size={22} />
      Your AI Study Summary
    </h2>

    <div className="whitespace-pre-wrap leading-7 text-gray-200">
      {summary}
    </div>
  </div>
)}
               
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/3 p-5">
              <FileText className="mb-3 text-blue-400" size={24} />
              <h3 className="font-semibold">PDF Reading</h3>
              <p className="mt-2 text-xs text-gray-400">
                Extract text from your study notes.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 p-5">
              <Sparkles className="mb-3 text-purple-400" size={24} />
              <h3 className="font-semibold">AI Summaries</h3>
              <p className="mt-2 text-xs text-gray-400">
                Turn lengthy notes into simple summaries.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 p-5">
              <BookOpen className="mb-3 text-green-400" size={24} />
              <h3 className="font-semibold">Easy Learning</h3>
              <p className="mt-2 text-xs text-gray-400">
                Understand important concepts faster.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-500">
          Your PDF will be processed securely by the StudyBuddy server.
        </p>
      </div>
    </main>
  );
}
