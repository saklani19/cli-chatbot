import { getChatCompletion } from "./groq-client.js";
import webSearch from "../utils/web-search.js";

export async function runChat(
  question: string,
  messages: any[],
  printMessage: (msg: string) => void = console.log
) {
  messages.push({ role: "user", content: question });

  while (true) {
    const response = await getChatCompletion(messages);
    const choice = response.choices[0];

    if (!choice) {
      console.error("No response from the model.");
      break;
    }

    const message = choice.message;
    messages.push(message);

    const toolCalls = message.tool_calls;

    if (!toolCalls) {
      printMessage(message.content || "")
      // console.log(`Assistant: ${message.content}`);
      // console.log("----------------------\n");
      break;
    }

    for (const tool of toolCalls) {
      const functionName = tool.function.name;
      const functionParams = tool.function.arguments;

      if (functionName === "web_search") {
        const toolResult = await webSearch(JSON.parse(functionParams));
        messages.push({
          tool_call_id: tool.id,
          role: "tool",
          content: toolResult,
        });
      }
    }
  }

  return messages;
}
