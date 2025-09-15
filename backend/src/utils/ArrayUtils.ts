import validateExistence from './ValidateExistence';

export function moveElementToHead<T>(array: T[], index: number): T[] {
  const newArray = [...array];
  const element = validateExistence(newArray.splice(index, 1)[0]);
  newArray.unshift(element);
  return newArray;
}
