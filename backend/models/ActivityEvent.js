import mongoose from 'mongoose';

const activityEventSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    source: {
      type: String,
      enum: ['leetcode', 'codeforces', 'course'],
      required: true,
    },
    externalId: {
      type: String,
      required: true,
    },
    occurredAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  { timestamps: true }
);

activityEventSchema.index({ userId: 1, occurredAt: 1 });
activityEventSchema.index({ userId: 1, source: 1, externalId: 1 }, { unique: true });

export default mongoose.model('ActivityEvent', activityEventSchema);
