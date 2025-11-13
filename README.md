# Chat Memory System

A medical chatbot that can save and search through past conversation insights using the file system (no vector database required).

## Setup

```bash
# Install dependencies (use bun)
bun install

# Create .env file
cp .env.example .env
# Add your AI_GATEWAY_API_KEY from Vercel AI Gateway
# Get your key from: https://vercel.com/dashboard/ai-gateway

# Run
bun run dev
```

## Your Task

You need to implement two core functions that enable the chatbot to save and retrieve medical insights:

### 1. `saveMemory()` Function
Store chat insights to the file system for later retrieval.

**Key Design Questions:**
- What file format will you use? (JSON, plain text, etc.)
- How will you structure files to enable efficient searching?
- What metadata should you store alongside insights?
- How will you handle the memory directory creation?

### 2. `searchMemories()` Function
Search through saved memory files and return relevant insights.

**Key Design Questions:**
- How will you read all memory files efficiently?
- How will you determine relevance without a vector database?
- What search strategy will you use? (keyword matching, string similarity, etc.)
- How will you rank results by relevance?

## Architecture Considerations

Before you start coding, think about:

1. **File Structure**: How should memory files be organized on disk?
2. **Search Strategy**: How can you find relevant memories without a vector DB?
3. **Privacy**: What data should/shouldn't be saved?
4. **AI Behavior**: When should the AI search memories vs use its own knowledge?

## Testing Your Implementation

The starter code includes an example query:
```typescript
chat('I have a persistent cough and fever for 3 days');
```

You can test by:
1. Running multiple conversations and saving insights
2. Searching for those insights in later conversations
3. Verifying the AI can recall relevant past information

## Bonus Challenge

Can you make the system save insights DURING the conversation stream, not just at the end?

## Evaluation Focus

- **File structure design**: Is it simple and searchable?
- **Search implementation**: Pragmatic vs over-engineered?
- **AI SDK understanding**: Proper use of tool calling?
- **Code quality**: Clean, maintainable, handles edge cases?
- **Speed**: How quickly can you build a working solution?

## Tips

- Start simple, iterate if needed
- No vector DB required - keep it pragmatic
- Focus on working code over perfect architecture
- The AI SDK's tool system will handle calling your functions
