# VidBrief — YouTube Video Summarizer

A professional YouTube video summarizer with a polished UI. Paste any YouTube link and get an AI-powered summary with key takeaways, topics, and detailed insights.

## Features

- **Professional summaries** — Overview, key points, detailed analysis, and topic tags
- **Beautiful dark UI** — Modern, responsive design with smooth animations
- **Fast** — Summaries generated in 10–30 seconds
- **Copy to clipboard** — Export the full summary as markdown
- **Video preview** — Thumbnail and direct link to the source video

## Prerequisites

- Node.js 18+
- An [OpenAI API key](https://platform.openai.com/api-keys)
- YouTube videos with **captions/subtitles enabled** (required for transcript extraction)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment**

   Copy `.env.example` to `.env.local` and add your OpenAI API key:

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:

   ```
   OPENAI_API_KEY=sk-your-actual-key-here
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Paste a YouTube URL (e.g. `https://www.youtube.com/watch?v=...` or `https://youtu.be/...`)
2. Click **Summarize**
3. Review the professional summary with overview, key takeaways, and detailed analysis
4. Use **Copy full summary** to export the result

## Supported URL formats

- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/shorts/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`
- Raw 11-character video ID

## Tech Stack

- **Next.js 16** — React framework with App Router
- **Tailwind CSS 4** — Styling
- **OpenAI GPT-4o-mini** — AI summarization
- **youtube-transcript** — Caption/transcript extraction
- **Lucide React** — Icons

## Limitations

- Videos must have captions or subtitles available (auto-generated or manual)
- Very long videos may have truncated transcripts (50k character limit)
- Requires a valid OpenAI API key (usage is billed by OpenAI)

## Production Build

```bash
npm run build
npm start
```

## License

MIT
