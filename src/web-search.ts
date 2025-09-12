import "dotenv/config";
import requireEnv from "./environment-variable-check.js";
import { tavily } from "@tavily/core";

const tvly = tavily({ apiKey: requireEnv("TAVILY_API_KEY") });

export default async function webSearch({ query }: { query: string }) {
  // here we will do the Tavily API call
  console.log("Calling web search...");

  const response = await tvly.search(query);
  // console.log("tavily response: ", response);

  const final_response = response.results
    .map((result) => result.content)
    .join("\n\n");

  return final_response;
}
