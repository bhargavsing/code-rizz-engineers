import Contest from '../models/Contest.js';
import ContestQuestion from '../models/ContestQuestion.js';
import VirtualParticipation from '../models/VirtualParticipation.js';
import Submission from '../models/Submission.js';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import { checkSubmission } from '../utils/codeforcesService.js';

export const createContest = async (req, res, next) => {
    try {
        const { title, description, startTime, prizes, questions } = req.body;
        if (!questions || questions.length !== 4) {
            return next(new AppError('A contest must have exactly 4 questions', 400));
        }
        const contest = await Contest.create({
            title,
            description,
            startTime,
            prizes,
            createdBy: req.user.id,
        });
        const questionDocs = await ContestQuestion.insertMany(
            questions.map((q, index) => ({
                ...q,
                contestId: contest._id,
                orderIndex: index + 1,
            }))
        );
        contest.questions = questionDocs.map((q) => q._id);
        await contest.save();
        res.status(201).json({
            success: true,
            message: 'Contest created successfully',
            data: contest,
        });
    } catch (err) {
        next(err);
    }
};

export const getAllContests = async (req, res, next) => {
    try {
        const contests = await Contest.find()
            .sort({ startTime: -1 })
            .select('-questions');
        res.status(200).json({
            success: true,
            count: contests.length,
            data: contests,
        });
    } catch (err) {
        next(err);
    }
};

export const getUpcomingContest = async (req, res, next) => {
    try {
        const contest = await Contest.findOne({
            status: 'upcoming',
            startTime: { $gte: new Date() },
        })
            .sort({ startTime: 1 })
            .populate('questions');
        if (!contest) {
            return next(new AppError('No upcoming contest found', 404));
        }
        res.status(200).json({
            success: true,
            data: contest,
        });
    } catch (err) {
        next(err);
    }
};

// GET /api/contests/:id/my-submissions
export const getMySubmissions = async (req, res, next) => {
    try {
        const { isVirtual } = req.query;

        const submissions = await Submission.find({
            userId: req.user.id,
            contestId: req.params.id,
            status: 'accepted',
            isVirtual: isVirtual === 'true',
        });

        res.status(200).json({
            success: true,
            data: submissions,
        });
    } catch (err) {
        next(err);
    }
};

export const getContestById = async (req, res, next) => {
    try {
        const contest = await Contest.findById(req.params.id)
            .populate('questions')
            .populate('createdBy', 'name email');
        if (!contest) {
            return next(new AppError('Contest not found', 404));
        }
        res.status(200).json({
            success: true,
            data: contest,
        });
    } catch (err) {
        next(err);
    }
};

export const registerForContest = async (req, res, next) => {
    try {
        const contest = await Contest.findById(req.params.id);
        if (!contest) {
            return next(new AppError('Contest not found', 404));
        }
        if (contest.status === 'ended') {
            return next(new AppError('Contest has already ended', 400));
        }
        const alreadyRegistered = contest.registeredUsers.includes(req.user.id);
        if (alreadyRegistered) {
            return next(new AppError('You are already registered for this contest', 400));
        }
        contest.registeredUsers.push(req.user.id);
        await contest.save();
        res.status(200).json({
            success: true,
            message: 'Successfully registered for contest',
        });
    } catch (err) {
        next(err);
    }
};

export const getLeaderboard = async (req, res, next) => {
    try {
        const contest = await Contest.findById(req.params.id);
        if (!contest) {
            return next(new AppError('Contest not found', 404));
        }
        const submissions = await Submission.find({
            contestId: req.params.id,
            status: 'accepted',
            isVirtual: false,
        }).populate('userId', 'name avatar');
        const leaderboardMap = {};
        submissions.forEach((sub) => {
            const uid = sub.userId._id.toString();
            if (!leaderboardMap[uid]) {
                leaderboardMap[uid] = {
                    user: sub.userId,
                    totalScore: 0,
                    totalTime: 0,
                    solved: 0,
                };
            }
            leaderboardMap[uid].totalScore += sub.score;
            leaderboardMap[uid].totalTime += sub.timeTaken;
            leaderboardMap[uid].solved += 1;
        });
        const leaderboard = Object.values(leaderboardMap).sort((a, b) => {
            if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
            return a.totalTime - b.totalTime;
        });
        res.status(200).json({
            success: true,
            data: leaderboard,
        });
    } catch (err) {
        next(err);
    }
};

export const startVirtualContest = async (req, res, next) => {
    try {
        const contest = await Contest.findById(req.params.id).populate('questions');
        if (!contest) {
            return next(new AppError('Contest not found', 404));
        }
        if (!contest.isVirtualAvailable) {
            return next(new AppError('Virtual contest is not available yet', 400));
        }
        const existing = await VirtualParticipation.findOne({
            userId: req.user.id,
            contestId: contest._id,
        });
        if (existing) {
            return next(new AppError('You have already started this virtual contest', 400));
        }
        const virtualSession = await VirtualParticipation.create({
            userId: req.user.id,
            contestId: contest._id,
        });
        res.status(201).json({
            success: true,
            message: 'Virtual contest started',
            data: {
                virtualSession,
                questions: contest.questions,
                endTime: virtualSession.endTime,
            },
        });
    } catch (err) {
        next(err);
    }
};

export const submitSolution = async (req, res, next) => {
    try {
        const { questionId, isVirtual } = req.body;
        const user = await User.findById(req.user.id);
        if (!user.codeforcesHandle) {
            return next(new AppError('Please link your Codeforces handle in your profile first', 400));
        }
        const contest = await Contest.findById(req.params.id);
        if (!contest) {
            return next(new AppError('Contest not found', 404));
        }
        const question = await ContestQuestion.findById(questionId);
        if (!question) {
            return next(new AppError('Question not found', 404));
        }
        const alreadyAccepted = await Submission.findOne({
            userId: req.user.id,
            contestId: contest._id,
            questionId,
            status: 'accepted',
            isVirtual: isVirtual || false,
        });
        if (alreadyAccepted) {
            return next(new AppError('You have already solved this question', 400));
        }
        const contestStart = isVirtual
            ? (await VirtualParticipation.findOne({
                userId: req.user.id,
                contestId: contest._id,
            })).startedAt
            : contest.startTime;
        const result = await checkSubmission({
            handle: user.codeforcesHandle,
            contestId: question.codeforcesContestId,
            problemIndex: question.codeforcesIndex,
            afterTime: contestStart,
        });
        if (!result.verified) {
            return res.status(200).json({
                success: false,
                message: 'No accepted submission found on Codeforces yet. Please solve the problem first!',
            });
        }
        const submission = await Submission.create({
            userId: req.user.id,
            contestId: contest._id,
            questionId,
            status: 'accepted',
            score: question.score,
            timeTaken: result.timeTaken,
            isVirtual: isVirtual || false,
            submittedAt: new Date(),
        });
        if (isVirtual) {
            await VirtualParticipation.findOneAndUpdate(
                { userId: req.user.id, contestId: contest._id },
                { $inc: { totalScore: question.score } }
            );
        }
        res.status(201).json({
            success: true,
            message: '✅ Submission verified! Score added.',
            data: submission,
        });
    } catch (err) {
        next(err);
    }
};