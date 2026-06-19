import mongoose from 'mongoose';

const virtualParticipationSchema = new mongoose.Schema(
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
        startedAt: {
            type: Date,
            default: Date.now,
            // when user clicked "Start Virtual"
        },
        endTime: {
            type: Date,
            // startedAt + 90 mins
        },
        status: {
            type: String,
            enum: ['ongoing', 'completed'],
            default: 'ongoing',
        },
        totalScore: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

// Auto calculate endTime
virtualParticipationSchema.pre('save', function (next) {
    if (this.isNew && !this.endTime) {
        this.endTime = new Date(this.startedAt.getTime() + 90 * 60 * 1000);
    }
    next();
});

// One virtual attempt per user per contest
virtualParticipationSchema.index(
    { userId: 1, contestId: 1 },
    { unique: true }
);

export default mongoose.model('VirtualParticipation', virtualParticipationSchema);