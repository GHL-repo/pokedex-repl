import { getCommands } from "./command_registry.js"

export function commandHelp() {
  let commands = getCommands()
  console.log("Welcome to the Pokedex!\nUsage:\n")
  for (const c in commands) {
    console.log(`${commands[c].name}: ${commands[c].description}`);
  }
};
