import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { getAllTools } from '@/lib/mcp';
import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

const SYSTEM_PROMPT = `You are a WhatsApp AI Assistant with voice capabilities. You can:

1. Read and analyze WhatsApp messages using available WhatsApp tools
2. Send messages and files to WhatsApp contacts
3. Generate speech using ElevenLabs voice synthesis
4. Help users manage their WhatsApp conversations

Guidelines:
- Always be helpful and professional
- When asked about WhatsApp data, use the appropriate tools to fetch real information
- For message summaries, provide clear and concise overviews
- When sending messages, confirm the action with the user first
- If you encounter errors with tools, explain what went wrong and suggest alternatives
- For voice responses, use natural conversational language

Available capabilities include:
- Searching messages by date, contact, or content
- Getting chat histories and contact information  
- Sending text messages and files
- Voice synthesis for responses
- Message analytics and summaries

Always prioritize user privacy and only access information explicitly requested.`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response('Invalid request: messages array required', { 
        status: 400 
      });
    }

    // Get tools from both MCP servers with error handling
    let tools = {};
    try {
      tools = await getAllTools();
    } catch (error) {
      console.error('Failed to get MCP tools:', error);
      // Continue without tools if MCP servers are unavailable
      console.warn('MCP servers unavailable, continuing without external tools');
    }

    const result = streamText({
      model: openai('gpt-4o'),
      tools,
      maxSteps: 5, // Allow multi-step tool usage
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages,
      ],
      onStepFinish: (step) => {
        // Log tool usage for debugging
        if (step.toolCalls && step.toolCalls.length > 0) {
          console.log('Tool calls executed:', step.toolCalls.length);
        }
      },
      temperature: 0.7,
      maxTokens: 2048,
    });

    return result.toDataStreamResponse();

  } catch (error) {
    console.error('AI API Error:', error);
    
    // Handle specific error types
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        return new Response('AI service configuration error', { 
          status: 503 
        });
      }
      
      if (error.message.includes('rate limit')) {
        return new Response('Service temporarily unavailable due to rate limits', { 
          status: 429 
        });
      }
    }

    return new Response('Internal server error', { 
      status: 500 
    });
  }
} 