import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { YoutubeTranscript } from "youtube-transcript";
import { extractVideoId } from "@/lib/youtube";
import type { VideoSummary } from "@/types/summary";

const MAX_TRANSCRIPT_CHARS = 50000;

function getGemini() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenerativeAI(apiKey);
}

function truncateTranscript(text: string): string {
  if (text.length <= MAX_TRANSCRIPT_CHARS) return text;
  return text.slice(0, MAX_TRANSCRIPT_CHARS) + "\n\n[Transcript truncated due to length]";
}

async function generateSummary(transcript: string): Promise<VideoSummary> {
  const genAI = getGemini();
  if (!genAI) throw new Error("Gemini API key is not configured.");

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json" },
  });

  const prompt = `You are an expert content analyst who creates professional, clear video summaries.
Analyze the transcript and return a JSON object with exactly these fields:
- "title": A concise, descriptive title for the video content (not generic)
- "overview": A 2-3 sentence executive summary capturing the main message
- "keyPoints": An array of 5-8 bullet points with the most important insights, facts, or arguments
- "detailedSummary": A well-structured paragraph summary (150-250 words) written in professional prose
- "topics": An array of 3-6 topic tags/keywords

Write in clear, professional language. Be accurate to the transcript. Do not invent information not present in the transcript.

Summarize this YouTube video transcript professionally:

${transcript}`;

  const result = await model.generateContent(prompt);
  const content = result.response.text();

  if (!content) {
    throw new Error("Failed to generate summary from AI");
  }

  const parsed = JSON.parse(content) as VideoSummary;

  if (!parsed.title || !parsed.overview || !parsed.keyPoints || !parsed.detailedSummary) {
    throw new Error("Invalid summary format received from AI");
  }

  return {
    title: parsed.title,
    overview: parsed.overview,
    keyPoints: Array.isArray(parsed.keyPoints) ? parsed.keyPoints : [],
    detailedSummary: parsed.detailedSummary,
    topics: Array.isArray(parsed.topics) ? parsed.topics : [],
  };
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { success: false, error: "Gemini API key is not configured. Add GEMINI_API_KEY to your .env.local file." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { url } = body as { url?: string };

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { success: false, error: "Please provide a valid YouTube video URL." },
        { status: 400 }
      );
    }

    const videoId = extractVideoId(url);
    if (!videoId) {
      return NextResponse.json(
        { success: false, error: "Invalid YouTube URL. Please paste a valid link (e.g. youtube.com/watch?v=... or youtu.be/...)." },
        { status: 400 }
      );
    }

    let transcriptItems;
    try {
      transcriptItems = await YoutubeTranscript.fetchTranscript(videoId);
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Could not fetch captions for this video. The video may not have subtitles/captions enabled, or they may be restricted.",
        },
        { status: 422 }
      );
    }

    if (!transcriptItems.length) {
      return NextResponse.json(
        { success: false, error: "No transcript content found for this video." },
        { status: 422 }
      );
    }

    const fullTranscript = transcriptItems.map((item) => item.text).join(" ");
    const truncated = truncateTranscript(fullTranscript);

    const summary = await generateSummary(truncated);

    return NextResponse.json({
      success: true,
      videoId,
      summary,
    });
  } catch (error) {
    console.error("Summarize error:", error);
    const message = error instanceof Error ? error.message : "An unexpected error occurred.";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
