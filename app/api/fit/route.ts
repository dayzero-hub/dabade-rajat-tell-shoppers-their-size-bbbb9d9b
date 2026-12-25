// The app/api/fit route — the Connect ticket fills this in. It is a stub on purpose.
//
// Outline of what goes here (Vercel AI SDK + the free OpenRouter model):
//
//   import { streamText, tool } from 'ai'
//   import { createOpenRouter } from '@openrouter/ai-sdk-provider'
//   import { z } from 'zod'
//
//   const openrouter = createOpenRouter({ apiKey: process.env.OPENROUTER_API_KEY })
//
//   const result = streamText({
//     model: openrouter('openrouter/free'),
//     system: '...your system prompt...',
//     messages,
//     tools: {
//       // TODO: the tools you wrote in the Define ticket (sizeFor and sizesFor, from lib/fit.ts),
//       // each with a zod input schema, calling your code in lib/.
//     },
//   })
//   return result.toUIMessageStreamResponse()
//
// The key is read here, on the server, and never sent to the browser.

export async function POST() {
  if (!process.env.OPENROUTER_API_KEY) {
    return Response.json({ error: 'OPENROUTER_API_KEY is not set — see .env.example' }, { status: 500 })
  }
  // TODO (Connect ticket): replace this with the streamText call above.
  return Response.json({ error: 'Not built yet' }, { status: 501 })
}
