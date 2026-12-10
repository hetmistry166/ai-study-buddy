
import { GoogleGenAI } from "@google/genai";
import { extractText, getDocumentProxy } from "unpdf";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let pdf: Awaited<ReturnType<typeof getDocumentProxy>> | undefined;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please upload a PDF file." },
        { status: 400 }
      );
    }

    if (
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      return NextResponse.json(
        { error: "Only PDF files are allowed." },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "PDF size must be less than 10 MB." },
        { status: 400 }
      );
    }

    const buffer = new Uint8Array(await file.arrayBuffer());

    if (new TextDecoder().decode(buffer.slice(0, 5)) !== "%PDF-") {
      return NextResponse.json(
        { error: "The uploaded file is not a valid PDF." },
        { status: 400 }
      );
    }

    pdf = await getDocumentProxy(buffer);

    if (pdf.numPages > 100) {
      return NextResponse.json(
        { error: "PDF cannot contain more than 100 pages." },
        { status: 400 }
      );
    }

    const result = await extractText(pdf, {
      mergePages: true,
    });

    const extractedText = result.text.trim();

    if (!extractedText) {
      return NextResponse.json(
        { error: "No readable text found in this PDF." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are StudyBuddy, an expert quiz creator.

Create exactly 10 multiple-choice questions from the supplied study notes.

Return ONLY valid JSON in this exact structure:
{
  "questions": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Simple explanation of the correct answer"
    }
  ]
}

Rules:
- Every question must have exactly 4 options.
- correctAnswer must be the zero-based index of the correct option (0, 1, 2, or 3).
- Questions must be based only on the supplied notes.
- Avoid duplicate questions.
- Make questions clear and suitable for students.
- Do not include markdown code fences.

STUDY NOTES:
${extractedText.slice(0, 40000)}`,
    });

    const rawText = response.text || "";
    const cleanedText = rawText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const quizData = JSON.parse(cleanedText);

    if (
      !Array.isArray(quizData.questions) ||
      quizData.questions.length !== 10 ||
      quizData.questions.some(
        (q: any) =>
          typeof q.question !== "string" ||
          !Array.isArray(q.options) ||
          q.options.length !== 4 ||
          !Number.isInteger(q.correctAnswer) ||
          q.correctAnswer < 0 ||
          q.correctAnswer > 3 ||
          typeof q.explanation !== "string"
      )
    ) {
      throw new Error("Gemini returned an invalid quiz format.");
    }

    return NextResponse.json({
      questions: quizData.questions,
      fileName: file.name,
    });
  } catch (error) {
    console.error("Quiz Generator Error:", error);

    return NextResponse.json(
      { error: "Something went wrong while generating your quiz." },
      { status: 500 }
    );
  }
}
