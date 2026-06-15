import ActivityEvent from '../models/ActivityEvent.js';

// Call this from a scheduled worker after fetching LeetCode or Codeforces submissions.
export const cacheExternalActivities = async (userId, source, submissions) => {
  if (!['leetcode', 'codeforces'].includes(source)) {
    throw new Error('External activity source must be leetcode or codeforces');
  }

  const operations = submissions.map((submission) => ({
    updateOne: {
      filter: { userId, source, externalId: String(submission.id) },
      update: {
        $setOnInsert: {
          userId,
          source,
          externalId: String(submission.id),
          occurredAt: new Date(submission.occurredAt),
        },
      },
      upsert: true,
    },
  }));

  if (operations.length) await ActivityEvent.bulkWrite(operations, { ordered: false });
};
