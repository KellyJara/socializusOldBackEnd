import mongoose, { Schema, InferSchemaType, Document } from 'mongoose';

/**
 * Schema for organisers ratings.
 */
const OrganisersRatingsSchema = new Schema(
  {
    ratedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    organizer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    activity: { type: Schema.Types.ObjectId, ref: 'Activity', required: true },
    rating: { type: Number, required: true },
    comment: String,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    collection: 'organiserRatings',
  }
);

type OrganisersRatingsModel = InferSchemaType<typeof OrganisersRatingsSchema> &
  Document;

const OrganiserRating = mongoose.model<OrganisersRatingsModel>(
  'OrganiserRating',
  OrganisersRatingsSchema
);

export { OrganiserRating, OrganisersRatingsModel };
