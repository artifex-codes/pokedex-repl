import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  #cache: Cache;

  constructor(cacheInterval: number) {
    this.#cache = new Cache(cacheInterval);
  }

  closeCache(): void {
    this.#cache.stopReapLoop();
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    return this.getJSON<ShallowLocations>(url);
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const name = encodeURIComponent(locationName);
    return this.getJSON<Location>(`${PokeAPI.baseURL}/location-area/${name}`);
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const name = encodeURIComponent(pokemonName);
    return this.getJSON<Pokemon>(`${PokeAPI.baseURL}/pokemon/${name}`);
  }

  private async getJSON<T>(url: string): Promise<T> {
    const cached = this.#cache.get<T>(url);
    if (cached !== undefined) {
      return cached;
    }

    const response = await fetch(url);
    // fetch only rejects on network failures, so check for HTTP errors too
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status} ${response.statusText}`);
    }
    const data = (await response.json()) as T;
    this.#cache.add(url, data);
    return data;
  }
}

export type NamedResource = {
  name: string;
  url: string;
};

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedResource[];
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  location: NamedResource;
  names: {
    name: string;
    language: NamedResource;
  }[];
  encounter_method_rates: {
    encounter_method: NamedResource;
    version_details: {
      rate: number;
      version: NamedResource;
    }[];
  }[];
  pokemon_encounters: {
    pokemon: NamedResource;
    version_details: {
      version: NamedResource;
      max_chance: number;
      encounter_details: {
        min_level: number;
        max_level: number;
        chance: number;
        method: NamedResource;
        condition_values: NamedResource[];
      }[];
    }[];
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  // the API returns null for some Pokemon
  base_experience: number | null;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    effort: number;
    stat: NamedResource;
  }[];
  types: {
    slot: number;
    type: NamedResource;
  }[];
};
