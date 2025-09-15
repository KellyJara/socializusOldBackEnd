import mongoose, { Schema, InferSchemaType, Document } from 'mongoose';

/**
 * Schema for mail verification.
 */
const MailVerificationSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
    },
    verificationCode: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    collection: 'mailVerifications',
  }
);

type MailVerificationModel = InferSchemaType<typeof MailVerificationSchema> &
  Document;

const MailVerification = mongoose.model<MailVerificationModel>(
  'MailVerification',
  MailVerificationSchema
);

export { MailVerification, MailVerificationModel };
