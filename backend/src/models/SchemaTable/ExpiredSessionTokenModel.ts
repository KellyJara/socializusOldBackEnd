import mongoose, { Schema, InferSchemaType, Document } from 'mongoose';

/**
 * Schema for expired session tokens.
 */
const ExpiredSessionTokenSchema = new Schema(
  {
    jwtToken: {
      type: String,
      required: true,
      unique: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      required: true,
    },
  },
  {
    collection: 'expiredSessionTokens',
  }
);

type ExpiredSessionTokenModel = InferSchemaType<
  typeof ExpiredSessionTokenSchema
> &
  Document;

const ExpiredSessionToken = mongoose.model<ExpiredSessionTokenModel>(
  'ExpiredSessionToken',
  ExpiredSessionTokenSchema
);

export { ExpiredSessionToken, ExpiredSessionTokenModel };
