import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./help.js";
import {commandInspect} from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import { commandMap, commandMapBack } from "./command_map.js";
import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "displays the names of 20 location areas in the Pokemon world",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 location areas",
      callback: commandMapBack,
    },
    explore: {
      name: "explore <area_name>",
      description: "Lists the Pokemon found in a location area",
      callback: commandExplore,
    },
    inspect: {
      name: "inspect <pokemon_name>", 
      description: "Takes the name of a Pokemon and prints the name, height, weight, stats and type(s) of the Pokemon", 
      callback: commandInspect, 
    },
    catch: {
      name: "catch <pokemon_name>",
      description: "Throws a Pokeball at a Pokemon to try to catch it",
      callback: commandCatch,
    },
    pokedex: {
      name: "pokedex",
      description: "Lists the Pokemon you have caught",
      callback: commandPokedex,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
  };
}
