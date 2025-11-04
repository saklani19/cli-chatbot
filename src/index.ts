import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

import Groq from "groq-sdk";
import "dotenv/config";
import webSearch from "./web-search.js";
import requireEnv from "./environment-variable-check.js";

const groq = new Groq({ apiKey: requireEnv("GROQ_API_KEY") });

async function main() {
  const rl = readline.createInterface({ input: stdin, output: stdout });

  const messages: Groq.Chat.ChatCompletionMessageParam[] = [
    {
      role: "system",
      content: `You are a helpful, intelligent, and concise personal assistant.
                Your primary role is to assist the user with questions, tasks, and information needs in a conversational and friendly and polite manner.
                If a question requires real-time data or up-to-date information from the internet, use the "web_search" tool to find the most accurate and current results.
                Respond as clearly and helpfully as possible. If you are unsure or need external data to answer well, don't guess, call the appropriate tool.
                Current date and time: ${new Date().toUTCString()}`,
    },
  ];

  while (true) {
    const question = await rl.question("You: ");

    if (question === "/bye") {
      console.log("\n------ END OF CHAT ------\n");
      break;
    }

    messages.push({
      role: "user",
      content: question,
    });

    while (true) {
      const response: Groq.Chat.ChatCompletion =
        await groq.chat.completions.create({
          model: "openai/gpt-oss-120b",
          temperature: 0,
          messages: messages,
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
                      description:
                        "The search query to perform the web search on.",
                    },
                  },
                  required: ["query"],
                },
              },
            },
          ],
          tool_choice: "auto",
        });

      const choice = response.choices[0];

      if (!choice) {
        console.error("No response from the model. Exiting.");
        break;
      }

      const message = choice.message;
      messages.push(message);

      const tool_calls = message.tool_calls;

      if (!tool_calls) {
        console.log(`Assistant: ${message.content}`);
        console.log("----------------------\n");
        break; // break to come out of the infinite loop
      }

      for (const tool of tool_calls) {
        // console.log(`tool:`, tool, "\n");
        const function_name = tool.function.name;
        const function_params = tool.function.arguments;

        if (function_name === "web_search") {
          const tool_result = await webSearch(JSON.parse(function_params));
          // console.log("Tool result: ", tool_result);

          messages.push({
            tool_call_id: tool.id,
            role: "tool",
            content: tool_result,
          });
        }
      }
    }
  }

  rl.close();
}

main();
