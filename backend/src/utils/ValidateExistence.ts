/**
 * 🇬🇧 Validates that a value is not null or undefined.
 * 🇫🇷 Vérifie qu'une valeur n'est pas nulle ou indéfinie.
 *
 * @param value - The value to validate.
 * @param errorMessage - The error message to display if the value is null or undefined.
 *
 * @returns The value if it is not null or undefined.
 *
 * @throws ReferenceError
 * An error if the value is null or undefined.
 */
export default function validateExistence<T>(
  value: T,
  errorMessage: string = 'Value not provided.'
): NonNullable<T> {
  if (
    value === undefined ||
    value === null ||
    (typeof value !== 'number' && !value)
  ) {
    throw new ReferenceError(errorMessage);
  }

  return value;
}
