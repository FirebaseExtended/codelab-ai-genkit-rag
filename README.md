# Build gen AI features powered by your data with Genkit

This is the code for the [Build gen AI features powered by your data with Genkit](https://firebase.google.com/codelabs/ai-genkit-rag) codelab.

## Getting Started

First, update `src/lib/genkit/genkit.config.ts` with your own Firebase project ID and log in using `gcloud auth application-default login`.
See the [Genkit documentation](https://genkit.dev/docs/integrations/vertex-ai/) for more information about using Genkit with the Gemini platform API.

> **Building with an AI coding agent (like [Antigravity](https://antigravity.google/))?**
> Install the Genkit JS Agent Skill first:
>
> ```bash
> npx skills add genkit-ai/skills --skill developing-genkit-js
> ```

Then install the dependencies:

```bash
npm install
```

Then run Genkit Developer UI standalone:

```bash
npm run dev:genkit
```

Alternatively, run Genkit Developer UI alongside the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:4000](http://localhost:4000) in your browser to launch the Genkit Developer UI.

Open [http://localhost:3000](http://localhost:3000) in your browser to see the Next.js app.

You can start editing the app by modifying `src/lib/genkit/placesRetriever.ts`, `src/lib/genkit/itineraryFlow.ts`, and `src/app/gemini/page.tsx`. The page auto-updates as you edit the files.
