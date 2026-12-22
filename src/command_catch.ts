import type { State } from "./state.js";

// base experience at which the chance of a catch is 50%
const HALF_CHANCE_EXPERIENCE = 50;

export async function commandCatch(state: State, pokemonName?: string): Promise<void> {
  if (!pokemonName) {
    console.log("usage: catch <pokemon_name>");
    return;
  }

  // fetch first so a mistyped name fails before any ball is thrown
  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
  console.log(`Throwing a Pokeball at ${pokemon.name}...`);

  // unknown base experience counts as a hard catch
  const experience = pokemon.base_experience ?? 300;
  const chance = HALF_CHANCE_EXPERIENCE / (HALF_CHANCE_EXPERIENCE + experience);

  if (Math.random() >= chance) {
    console.log(`${pokemon.name} escaped!`);
    return;
  }

  state.pokedex[pokemon.name] = pokemon;
  console.log(`${pokemon.name} was caught!`);
}
