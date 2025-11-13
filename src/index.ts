// chat-memory-demo/src/index.ts
import { streamText, tool } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';
import 'dotenv/config';

const MEMORY_DIR = './chat-memories';

// Note: This uses Vercel AI Gateway automatically when AI_GATEWAY_API_KEY is set
// The openai() provider will route through the gateway for cost optimization and monitoring

/**
 * TODO: Implement saveMemory function
 *
 * This function should save chat insights to the file system for later retrieval.
 *
 * Key considerations:
 * - What file format should you use? (JSON, plain text, etc.)
 * - How should you organize files to make searching easier?
 * - What metadata should you store alongside the insight?
 * - Should you create the MEMORY_DIR if it doesn't exist?
 */
async function saveMemory(
  chatId: string,
  insight: string,
  metadata: { symptoms?: string[], context?: string }
) {
  // Your implementation here
}

/**
 * TODO: Implement searchMemories function
 *
 * This function should search through saved memory files and return relevant insights.
 *
 * Key considerations:
 * - How do you read all memory files from the directory?
 * - How do you determine relevance without a vector database?
 * - Should you use simple string matching, keyword extraction, or something else?
 * - What should you return if no relevant memories are found?
 */
async function searchMemories(query: string): Promise<string[]> {
  // Your implementation here
  return [];
}

// Main chat function
async function chat(userMessage: string) {
  const result = streamText({
    model: openai('gpt-4o-mini'),
    messages: [{ role: 'user', content: userMessage }],
    tools: {
      searchPastChats: tool({
        description: 'Search past medical conversations for relevant context',
        inputSchema: z.object({
          query: z.string().describe('What to search for'),
        }),
        execute: async ({ query }: { query: string }) => {
          const results = await searchMemories(query);
          return { results };
        },
      }),
      saveInsight: tool({
        description: 'Save important medical insight for future reference',
        inputSchema: z.object({
          insight: z.string(),
          symptoms: z.array(z.string()).optional(),
        }),
        execute: async ({ insight, symptoms }: { insight: string; symptoms?: string[] }) => {
          await saveMemory(Date.now().toString(), insight, { symptoms });
          return { saved: true };
        },
      }),
    },
  });

  for await (const chunk of result.textStream) {
    process.stdout.write(chunk);
  }
}

// Example usage
chat('I have a persistent cough and fever for 3 days');
