import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Get current directory path
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Point to backend/.env explicitly
dotenv.config({ path: join(__dirname, '../.env') });

console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '✅ loaded' : '❌ missing');

import { sendContestReminderEmail } from './sendEmail.js';

sendContestReminderEmail({
  name: 'Varun',
  email: 'zorocodezz@gmail.com',
  contestTitle: 'Weekly Contest 01',
  startTime: new Date(Date.now() + 10 * 1000),
});

console.log('Test email sent!');