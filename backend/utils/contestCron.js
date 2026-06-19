import cron from 'node-cron';
import Contest from '../models/Contest.js';
import { sendContestReminderEmail } from './sendEmail.js';

// Runs every Sunday at 10:00 AM
cron.schedule('0 10 * * 0', async () => {
  try {
    console.log('⏰ Cron: Activating weekly contest...');

    const contest = await Contest.findOneAndUpdate(
      {
        status: 'upcoming',
        startTime: {
          $lte: new Date(),
        },
      },
      { status: 'active' },
      { new: true }
    );

    if (contest) {
      console.log(`✅ Contest "${contest.title}" is now ACTIVE`);
    } else {
      console.log('⚠️ No upcoming contest found to activate');
    }
  } catch (err) {
    console.error('❌ Cron error (activate):', err.message);
  }
});

// Runs every Sunday at 11:30 AM
cron.schedule('30 11 * * 0', async () => {
  try {
    console.log('⏰ Cron: Ending weekly contest...');

    const contest = await Contest.findOneAndUpdate(
      { status: 'active' },
      {
        status: 'ended',
        isVirtualAvailable: true,
      },
      { new: true }
    );

    if (contest) {
      console.log(`✅ Contest "${contest.title}" has ENDED — Virtual mode ON`);
    } else {
      console.log('⚠️ No active contest found to end');
    }
  } catch (err) {
    console.error('❌ Cron error (end):', err.message);
  }
});


// Runs every Sunday at 9:00 AM — 1 hour before contest
cron.schedule('0 9 * * 0', async () => {
  try {
    console.log('⏰ Cron: Sending reminder emails...');

    const contest = await Contest.findOne({
      status: 'upcoming',
      startTime: { $gte: new Date() },
    }).populate('registeredUsers', 'name email');

    if (!contest) {
      console.log('⚠️ No upcoming contest found for reminders');
      return;
    }

    // Send email to each registered user
    const emailPromises = contest.registeredUsers.map((user) =>
      sendContestReminderEmail({
        name: user.name,
        email: user.email,
        contestTitle: contest.title,
        startTime: contest.startTime,
      })
    );

    await Promise.all(emailPromises);

    console.log(`✅ Reminder emails sent to ${contest.registeredUsers.length} users`);
  } catch (err) {
    console.error('❌ Cron error (reminder):', err.message);
  }
});

export default cron;