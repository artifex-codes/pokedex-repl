export class Cache {
  #cache = new Map<string, CacheEntry<unknown>>();
  #reapIntervalId: NodeJS.Timeout | undefined;
  #interval: number;

  constructor(interval: number) {
    this.#interval = interval;
    this.#reapIntervalId = setInterval(() => this.#reap(), interval);
  }

  add<T>(key: string, val: T): void {
    this.#cache.set(key, { createdAt: Date.now(), val });
  }

  // T is not checked at runtime: callers must use the type they stored under this key
  get<T>(key: string): T | undefined {
    const entry = this.#cache.get(key);
    return entry?.val as T | undefined;
  }

  stopReapLoop(): void {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }

  #reap(): void {
    const oldest = Date.now() - this.#interval;
    for (const [key, entry] of this.#cache) {
      if (entry.createdAt < oldest) {
        this.#cache.delete(key);
      }
    }
  }
}

export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};
