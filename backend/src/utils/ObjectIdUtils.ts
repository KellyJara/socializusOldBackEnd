import { Types } from 'mongoose';

/**
 * Convert a string to a MongoDB ObjectId
 *
 * @param id - The string to convert to an ObjectId
 *
 * @returns The MongoDB ObjectId
 */
export function stringToObjectId(id: string): Types.ObjectId {
  return new Types.ObjectId(id);
}
