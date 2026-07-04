require('dotenv').config();
const app = require('./app');
const { initBot } = require('./bot/bot');
const { startReminderCron } = require('./services/reminder.service');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`[server] Grand School backend ${PORT}-portda ishlamoqda`);

  initBot();
  startReminderCron();
});
