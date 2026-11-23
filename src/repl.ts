import { createInterface } from "node:readline"
import { getCommands } from "./command_registry.js"

export async function startREPL(): Promise<void> {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'Pokedex > '
  });
  const commands = getCommands();

  rl.prompt();
  rl.on('line', (input) => {
    let cleanUserInput = cleanInput(input);
    let command = cleanUserInput[0]
    if (command in commands) {
      try {
        commands[command].callback(commands)
      } catch (error) {
        if (error instanceof Error) {
          console.error(error.message);
        } else {
          console.error("Unknown error:", error);
        }
      }
      rl.prompt();
    } else {
      console.log("Unknown command")
      rl.prompt();
    }
  });

}

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}
