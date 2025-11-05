import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { runChat } from "../core/chat-runner.js";

import { printHeader, createSpinner, printAssistantMessage, printError } from "./ui.js";

export async function startCLI() {
  const rl = readline.createInterface({ input: stdin, output: stdout });
  printHeader();

  const messages = [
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

    if (question.trim() === "/bye") {
      console.log("\n------ END OF CHAT ------\n");
      break;
    }

    const thinking = createSpinner("Thinking...").start();
    
    try {
      await runChat(question.trim(), messages, printAssistantMessage);
      thinking.succeed("Done\n")
    } catch (err: any) {
      thinking.stop();
      printError(err.message);
    } finally {
      stdin.resume();
    }
  }

  rl.close();
}
