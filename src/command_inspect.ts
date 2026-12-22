import type { State } from "./state.js";

export async function commandInspect(state: State, pokemonName?: string): Promise<void> {
  if (!pokemonName) {
    console.log("usage: inspect <pokemon_name>");
    return;
  }

  // hasOwn stops names like "constructor" matching inherited object properties
  if (!Object.hasOwn(state.pokedex, pokemonName)) {
    console.log("you have not caught that pokemon");
    return;
  }

  const pokemon = state.pokedex[pokemonName];
  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  console.log("Stats:");
  for (const { stat, base_stat } of pokemon.stats) {
    console.log(`  -${stat.name}: ${base_stat}`);
  }
  console.log("Types:");
  for (const { type } of pokemon.types) {
    console.log(`  - ${type.name}`);
  }
}
