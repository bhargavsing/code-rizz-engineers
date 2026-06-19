import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: false,
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    // --- Added for OAuth ---
    googleId: {
      type: String,
      default: null,
    },
    githubId: {
      type: String,
      default: null,
    },
    avatar: {
      type: String,
      default: null,
    },
    purchasedCourses: {
      type: [String],
      default: [],
    },
<<<<<<< HEAD
    courseAccess: {
      type: [
        {
          courseId: {
            type: String,
            required: true,
          },
          validUntil: {
            type: Date,
            required: true,
          },
          lastPaymentId: {
            type: String,
            default: null,
          },
          paymentIds: {
            type: [String],
            default: [],
          },
          updatedAt: {
            type: Date,
            default: Date.now,
          },
        },
      ],
      default: [],
    },
    callBookings: {
      type: [
        {
          paymentId: {
            type: String,
            required: true,
          },
          paidAt: {
            type: Date,
            default: Date.now,
          },
        },
      ],
      default: [],
    },
=======
    codeforcesHandle: {
  type: String,
  default: null,
  trim: true,
},
>>>>>>> origin/varun-changes
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.password || !this.isModified('password')) {
    return next();
  }

  const salt = await bcryptjs.genSalt(10);
  this.password = await bcryptjs.hash(this.password, salt);
  return next();
});

// Method to compare passwords
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema);
