import { createInterface } from "node:readline"

export async function startREPL(): Promise<void> {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'Pokedex > '
  });

  rl.prompt();
  rl.on('line', (input) => {
    let clean = cleanInput(input);
    if (input != "") {
      console.log(`Your command was: ${clean[0]}`)
      rl.prompt();
    } else {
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
