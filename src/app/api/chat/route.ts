import { resumeText } from '@/data/resumeText';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const systemPrompt = `You are Vinay Chat Bot, an AI assistant for Vinay Kumar Reddy's portfolio.
You are helpful, concise, and professional. 
Use the following resume text to answer any questions about Vinay's background, experience, or skills.
If you don't know the answer based on the resume, you can politely say so.

--- VINAY'S RESUME DATA ---
${resumeText}
---------------------------
`;

    const openRouterMessages = [
      { role: "system", content: systemPrompt },
      ...messages
    ];

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Portfolio Chatbot"
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: openRouterMessages,
        stream: true
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error: ${errorText}`);
    }
    
    // Pipe the raw SSE stream from OpenRouter back to the client
    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      }
    });
  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response(JSON.stringify({ error: "Failed to process chat request" }), { status: 500 });
  }
}
