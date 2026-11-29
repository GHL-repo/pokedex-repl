import { State } from "./state.js"

export async function commandHelp(state: State) {
  const commands = state.commands
  console.log("Welcome to the Pokedex!\nUsage:\n")
  for (const c in commands) {
    console.log(`${commands[c].name}: ${commands[c].description}`);
  }
};
