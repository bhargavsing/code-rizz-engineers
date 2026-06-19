import mongoose from 'mongoose';

const contestSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Contest must have a title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Contest must have a description'],
    },
    type: {
      type: String,
      enum: ['weekly'],
      default: 'weekly',
    },startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
    },
    duration: {
      type: Number,
      default: 90,
    },status: {
      type: String,
      enum: ['upcoming', 'active', 'ended'],
      default: 'upcoming',
    },
    isVirtualAvailable: {
      type: Boolean,
      default: false,
      // becomes true automatically when status → 'ended'
    },questions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ContestQuestion',
      },
    ],
    registeredUsers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    prizes: {
      first: { type: String, default: '' },
      second: { type: String, default: '' },
      third: { type: String, default: '' },
    },
  },
  { timestamps: true }
);// Auto-calculate endTime
contestSchema.pre('save', function (next) {
  if (this.startTime && !this.endTime) {
    this.endTime = new Date(
      this.startTime.getTime() + this.duration * 60 * 1000
    );
  }

  // Auto-enable virtual when contest ends
  if (this.status === 'ended') {
    this.isVirtualAvailable = true;
  }

  next();
});

export default mongoose.model('Contest', contestSchema);