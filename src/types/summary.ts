export interface VideoSummary {
  title: string;
  overview: string;
  keyPoints: string[];
  detailedSummary: string;
  topics: string[];
  duration?: string;
}

export interface SummarizeResponse {
  success: true;
  videoId: string;
  summary: VideoSummary;
}

export interface SummarizeError {
  success: false;
  error: string;
}

export type SummarizeResult = SummarizeResponse | SummarizeError;
