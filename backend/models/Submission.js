import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    contestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contest',
      required: true,
    },
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ContestQuestion',
      required: true,
    }, code: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      enum: ['javascript', 'python', 'cpp', 'java'],
      required: true,
    },
    status: {
      type: String,
      enum: ['accepted', 'wrong_answer', 'time_limit_exceeded', 'runtime_error'],
      required: true,
    }, score: {
      type: Number,
      default: 0,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    timeTaken: {
      type: Number,
      // in seconds from contest start → used for leaderboard ranking
    },
    isVirtual: {
      type: Boolean,
      default: false,
      // true if submitted during virtual contest attempt
    }, code: {
      type: String,
      required: false,  // ← change from true to false
      default: '',
    },
    language: {
      type: String,
      required: false,  // ← change from true to false
      default: 'other',
    },
  },
  { timestamps: true }
);// Prevent duplicate accepted submissions
submissionSchema.index(
  { userId: 1, contestId: 1, questionId: 1, isVirtual: 1 },
  { unique: false }
);

export default mongoose.model('Submission', submissionSchema);