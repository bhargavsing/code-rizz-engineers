import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',          // links to User model
      required: true,
    },
    questionId: {
      type: String,         // e.g. "lc-1", "cf-2"
      required: true,
    },
    platform: {
      type: String,
      enum: ['leetcode', 'codeforces'],
      required: true,
    },
    completedAt: {
      type: Date,
      default: Date.now,
    },
  }
);

// Prevent duplicate entries — one user can't mark same question twice
progressSchema.index({ userId: 1, questionId: 1 }, { unique: true });

export default mongoose.model('Progress', progressSchema);