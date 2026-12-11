
import { GoogleGenAI } from "@google/genai";
import { extractText, getDocumentProxy } from "unpdf";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let pdf: Awaited<ReturnType<typeof getDocumentProxy>> | null = null;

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
      contents: `You are StudyBuddy, an expert study assistant.

Create exactly 10 useful flashcards from the supplied study material.

Each flashcard must contain:
- question: A clear question about an important concept.
- answer: A simple and accurate explanation.

Return ONLY valid JSON in this exact format:
{
  "cards": [
    {
      "question": "What is ...?",
      "answer": "..."
    }
  ]
}

Use simple student-friendly language.
Only use information from the supplied PDF.
Do not invent facts.

PDF CONTENT:
${extractedText.slice(0, 60000)}`,
    });

    const rawText = response.text || "";
    const cleanedText = rawText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const data = JSON.parse(cleanedText);

    if (
      !Array.isArray(data.cards) ||
      data.cards.length !== 10 ||
      !data.cards.every(
        (card: any) =>
          typeof card.question === "string" &&
          typeof card.answer === "string"
      )
    ) {
      return NextResponse.json(
        { error: "AI returned an invalid flashcard format. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      cards: data.cards,
      fileName: file.name,
    });
  } catch (error) {
    console.error("Flashcards API Error:", error);

    return NextResponse.json(
      { error: "Something went wrong while generating flashcards." },
      { status: 500 }
    );
  } finally {
    if (pdf) {
      await pdf.cleanup();
    }
  }
}
