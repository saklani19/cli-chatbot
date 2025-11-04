import Groq from "groq-sdk";
import requireEnv from "../utils/environment-variable-check.js";

const groq = new Groq({ apiKey: requireEnv("GROQ_API_KEY") });

export async function getChatCompletion(messages: Groq.Chat.ChatCompletionMessageParam[]) {
  return groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    messages,
    tools: [
      {
        type: "function",
        function: {
          name: "web_search",
          description:
            "Search the latest and verified information and real-time data on the internet.",
          parameters: {
            type: "object",
            properties: {
              query: {
                type: "string",
                description: "The search query to perform the web search on.",
              },
            },
            required: ["query"],
          },
        },
      },
    ],
    tool_choice: "auto",
  });
}
