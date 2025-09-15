// models/DeletedAccount.js
import mongoose, { Schema, InferSchemaType, Document } from 'mongoose';

/**
 * Schema for deleted accounts.
 */
const DeletedAccountSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
    },
    feedback: String,
    subscribe: {
      type: String,
      enum: ['no', 'yes'],
    },
    issuesFeedback: [{ type: String }],
  },
  {
    collection: 'deletedAccounts',
  }
);

type DeletedAccountModel = InferSchemaType<typeof DeletedAccountSchema> &
  Document;

const DeletedAccount = mongoose.model<DeletedAccountModel>(
  'DeletedAccount',
  DeletedAccountSchema
);

export { DeletedAccount, DeletedAccountModel };
