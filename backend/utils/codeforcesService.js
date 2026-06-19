import axios from 'axios';

const CF_API = 'https://codeforces.com/api';

// Verify that a codeforces handle exists
export const verifyCodeforcesHandle = async (handle) => {
    try {
        const res = await axios.get(`${CF_API}/user.info?handles=${handle}`);
        return res.data.status === 'OK';
    } catch (err) {
        return false;
    }
};// Check if user solved a specific problem after contest started
export const checkSubmission = async ({
    handle,
    contestId,
    problemIndex,
    afterTime, // contest start time
}) => {
    try {
        const res = await axios.get(
            `${CF_API}/user.status?handle=${handle}&count=50`
        );

        if (res.data.status !== 'OK') return false;

        const submissions = res.data.result;

        // Find accepted submission for this problem after contest started
        const found = submissions.find((sub) => {
            const solvedAfterStart =
                sub.creationTimeSeconds * 1000 > new Date(afterTime).getTime();

            const isCorrectProblem =
                sub.problem.contestId === contestId &&
                sub.problem.index === problemIndex;

            const isAccepted = sub.verdict === 'OK';

            return solvedAfterStart && isCorrectProblem && isAccepted;
        });

        if (!found) return { verified: false };

        return {
            verified: true,
            // Time taken in seconds from contest start
            timeTaken: Math.floor(
                found.creationTimeSeconds - new Date(afterTime).getTime() / 1000
            ),
            language: found.programmingLanguage,
        };
    } catch (err) {
        return { verified: false };
    }
};