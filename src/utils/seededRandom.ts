/**
 * Seeded random number generator for consistent results
 * Uses a simple Linear Congruential Generator (LCG)
 */
class SeededRandom {
  private seed: number;

  constructor(seed: number = 12345) {
    this.seed = seed;
  }

  next(): number {
    // Linear Congruential Generator parameters
    const a = 1664525;
    const c = 1013904223;
    const m = 2 ** 32;

    this.seed = (a * this.seed + c) % m;
    return this.seed / m;
  }

  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  nextFloat(min: number, max: number): number {
    return this.next() * (max - min) + min;
  }

  choice<T>(arr: T[]): T {
    return arr[this.nextInt(0, arr.length - 1)];
  }
}

export const seededRandom = new SeededRandom(42);

export const randomInt = (min: number, max: number) => seededRandom.nextInt(min, max);
export const randomFloat = (min: number, max: number) => seededRandom.nextFloat(min, max);
export const randomElement = <T,>(arr: T[]): T => seededRandom.choice(arr);
