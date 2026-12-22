import type { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  // undefined means we haven't started yet, null means we're past the last page
  if (state.nextLocationsURL === null) {
    console.log("you're on the last page");
    return;
  }
  await showLocations(state, state.nextLocationsURL);
}

export async function commandMapBack(state: State): Promise<void> {
  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }
  await showLocations(state, state.prevLocationsURL);
}

async function showLocations(state: State, pageURL?: string): Promise<void> {
  const page = await state.pokeAPI.fetchLocations(pageURL);

  state.nextLocationsURL = page.next;
  state.prevLocationsURL = page.previous;

  for (const location of page.results) {
    console.log(location.name);
  }
}
