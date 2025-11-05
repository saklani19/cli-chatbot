import chalk from "chalk";
import boxen from "boxen";
import ora from "ora";
import figlet from "figlet";


// Prints a formatted header when the CLI starts.
export function printHeader() {
  const text = figlet.textSync("MyCLI", { horizontalLayout: "full" });
  
  console.log(
    boxen(chalk.cyanBright.bold(text), {
      padding: 1,
      borderColor: "cyan",
      margin: 1,
      borderStyle: "round",
    })
  );
  console.log(chalk.gray("Type your message below. Type /bye to exit.\n"));
}


// Creates a new spinner with the given text.
export function createSpinner(text: string) {
  return ora({ text, color: "cyan" });
}


// Prints the assistant’s response in a clean box.
export function printAssistantMessage(content: string) {
  console.log(
    boxen(chalk.white(content), {
      padding: 1,
      borderColor: "green",
      margin: 1,
    })
  );
}


// Prints an error message in red.
export function printError(message: string) {
  console.error(chalk.redBright(`Error: ${message}`));
}
