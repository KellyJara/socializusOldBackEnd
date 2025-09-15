/**
 * 🇬🇧 Set the indices of an array of a certain length.
 * 🇫🇷 Définir les indices d'un tableau d'une certaine longueur.
 *
 * @typeParam L - The length of the array.
 * @typeParam T - The array of indices.
 */
export type Indices<
  L extends number,
  T extends number[] = []
> = T['length'] extends L ? T[number] : Indices<L, [T['length'], ...T]>;

/**
 * 🇬🇧 Set the type of an array with a length of at least L.
 * 🇫🇷 Définir le type d'un tableau avec une longueur d'au moins L.
 */
export type LengthAtLeast<
  T extends { length: number; [key: number]: unknown },
  L extends number
> = Pick<Required<T>, Indices<L>>;

/**
 * 🇬🇧 Type guard to check if an array has a length of at least L.
 * 🇫🇷 Vérifiez si un tableau a une longueur d'au moins L.
 *
 * @param arr - The array to check.
 * @param len - The minimum length the array must have.
 *
 * @returns True if the array has a length of at least L, false otherwise.
 */
export function hasLengthAtLeast<
  T extends { length: number; [key: number]: unknown },
  L extends number
>(arr: string[], len: number): arr is T & LengthAtLeast<T, L> {
  return arr.length >= len;
}
