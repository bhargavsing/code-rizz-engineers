import nodemailer from 'nodemailer';

const contestReminderTemplate = ({ name, contestTitle, startTime }) => {
  const formattedTime = new Date(startTime).toLocaleString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });

  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        
        <div style="background: #1a1a2e; padding: 30px; border-radius: 10px; text-align: center;">
          <h1 style="color: #e94560; margin: 0;">🏆 Contest Reminder</h1>
        </div>

        <div style="padding: 30px; background: #f9f9f9; border-radius: 10px; margin-top: 20px;">
          <h2 style="color: #1a1a2e;">Hey ${name}! 👋</h2>
          
          <p style="color: #555; font-size: 16px;">
            Your upcoming contest starts in <strong>1 hour!</strong>
          </p>

          <div style="background: #1a1a2e; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #e94560; margin: 0 0 10px 0;">📌 ${contestTitle}</h3>
            <p style="color: #fff; margin: 0;">🕙 Starts at: ${formattedTime} (IST)</p>
            <p style="color: #fff; margin: 5px 0 0 0;">⏱️ Duration: 90 Minutes</p>
            <p style="color: #fff; margin: 5px 0 0 0;">📝 Questions: 4</p>
          </div>

          <div style="background: #fff3cd; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107;">
            <p style="margin: 0; color: #856404;">
              💡 <strong>Tips:</strong> Make sure you are logged in and ready before the contest starts!
            </p>
          </div>

          <a 
            href="${process.env.CLIENT_URL}/contests"
            style="display: inline-block; margin-top: 20px; padding: 12px 30px; background: #e94560; color: white; text-decoration: none; border-radius: 5px; font-weight: bold;"
          >
            Go to Contest →
          </a>
        </div>

        <p style="text-align: center; color: #999; font-size: 12px; margin-top: 20px;">
          You received this because you registered for the contest.
        </p>

      </body>
    </html>
  `;
};

export const sendContestReminderEmail = async ({ name, email, contestTitle, startTime }) => {
  try {
    // ✅ Create transporter here — env vars are loaded by now
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Contest Platform" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `⏰ Contest Starting in 1 Hour — ${contestTitle}`,
      html: contestReminderTemplate({ name, contestTitle, startTime }),
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Reminder email sent to ${email}`);
  } catch (err) {
    console.error(`❌ Failed to send email to ${email}:`, err.message);
  }
};