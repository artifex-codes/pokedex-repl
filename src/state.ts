import { createInterface, type Interface } from "node:readline";
import { getCommands } from "./get_command.js";
import { PokeAPI, type Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  pokedex: Record<string, Pokemon>;
  nextLocationsURL?: string | null;
  prevLocationsURL: string | null;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return {
    rl,
    commands: getCommands(),
    pokeAPI: new PokeAPI(300_000),
    pokedex: {},
    nextLocationsURL: undefined,
    prevLocationsURL: null,
  };
}
