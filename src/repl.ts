import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.toLowerCase().split(/\s+/).filter(Boolean);
}

export async function startREPL(state: State): Promise<void> {
  const { rl, commands } = state;

  // Input can end while a command is still running; prompting then would throw
  let closed = false;
  rl.once("close", () => {
    closed = true;
  });

  rl.prompt();

  // for await handles one line at a time, so commands never overlap
  for await (const input of rl) {
    const [commandName, ...args] = cleanInput(input);

    if (commandName) {
      // hasOwn stops input like "constructor" matching inherited object properties
      if (Object.hasOwn(commands, commandName)) {
        try {
          await commands[commandName].callback(state, ...args);
        } catch (error) {
          console.log(error);
        }
      } else {
        console.log("Unknown command");
      }
    }

    if (!closed) {
      rl.prompt();
    }
  }

  // input can end without the exit command, and a running timer would keep the process alive
  state.pokeAPI.closeCache();
}
