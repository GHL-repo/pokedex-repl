import { State } from "./state.js"

export async function startREPL(state: State): Promise<void> {
  const rl = state.readline;
  const commands = state.commands;

  rl.prompt();
  rl.on('line', (input) => {
    let cleanUserInput = cleanInput(input);
    let command = cleanUserInput[0]
    if (command in commands) {
      try {
        commands[command].callback(state)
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
