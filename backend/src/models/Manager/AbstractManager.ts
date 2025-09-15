import { Model, Types } from 'mongoose';

/**
 * Type for ObjectId string. It was done this way to retain a trace of where this "string" value comes from.
 */
type ObjectIdString = ReturnType<typeof Types.ObjectId.toString>;

/**
 * Abstract manager class. All managers should extend this class. It provides basic CRUD operations however it is not comprised of static methods due to generic typing.
 *
 * @typeParam T - The type of the model (for example ChatModel).
 */
abstract class AbstractManager<T> {
  private model: Model<T>;

  protected constructor(model: Model<T>) {
    this.model = model;
  }

  /**
   * Fetches a model by its id.
   *
   * @param id - The id of the model.
   *
   * @returns The model if found, otherwise null.
   */
  async find(id: ObjectIdString | Types.ObjectId): Promise<T | null> {
    return this.model.findById(id);
  }

  /**
   * Find all models under a schema.
   *
   * @returns All models found.
   */
  async findAll(): Promise<T[]> {
    return this.model.find();
  }

  /**
   * Delete a model by its id.
   *
   * @param id - The id of the model.
   */
  async delete(id: ObjectIdString | Types.ObjectId): Promise<unknown> {
    return this.model.findByIdAndDelete(id);
  }
}

export { AbstractManager, ObjectIdString };
