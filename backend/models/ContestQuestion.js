import mongoose from 'mongoose';

const contestQuestionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Question must have a title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Question must have a description'],
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      required: true,
    },
    score: {
      type: Number,
      required: true,
      // easy → 100, medium → 200, hard → 300
    }, 
    contestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contest',
      required: true,
    },
    orderIndex: {
      type: Number,
      enum: [1, 2, 3, 4],
      required: true,
      // Q1 → easy, Q2 → easy/medium, Q3 → medium/hard, Q4 → hard
    },
    codeforcesContestId: {
      type: Number,
      required: true,
      // e.g. 1234 from codeforces.com/problemset/problem/1234/A
    },
    codeforcesIndex: {
      type: String,
      required: true,
      // e.g. "A", "B", "C", "D"
    },
    codeforcesUrl: {
      type: String,
      required: true,
      // e.g. https://codeforces.com/problemset/problem/1234/A
    },
  },
  { timestamps: true }
);// Max 4 questions per contest
contestQuestionSchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.model('ContestQuestion').countDocuments({
      contestId: this.contestId,
    });
    if (count >= 4) {
      return next(new Error('A contest can only have 4 questions'));
    }
  }
  next();
});

export default mongoose.model('ContestQuestion', contestQuestionSchema);