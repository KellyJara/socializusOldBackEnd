import mongoose, { Schema, InferSchemaType, Document } from 'mongoose';

/**
 * Schema for phone verification.
 */
const PhoneVerificationSchema = new Schema(
  {
    phoneNumber: {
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
    collection: 'phoneVerifications',
  }
);

type PhoneVerificationModel = InferSchemaType<typeof PhoneVerificationSchema> &
  Document;

const PhoneVerification = mongoose.model<PhoneVerificationModel>(
  'PhoneVerification',
  PhoneVerificationSchema
);

export { PhoneVerification, PhoneVerificationModel };
