require('dotenv').config();
const app = require('./app');
const { initBot } = require('./bot/bot');
const { startReminderCron } = require('./services/reminder.service');
const { ensureDatabaseReady } = require('./utils/autoMigrate');

const PORT = process.env.PORT || 5000;

async function start() {
  // Har safar server ishga tushganda: jadvallar yo'q bo'lsa yaratadi,
  // admin bo'lmasa yaratadi. Jadvallar mavjud bo'lsa hech narsa buzmaydi.
  await ensureDatabaseReady();

  app.listen(PORT, () => {
    console.log(`[server] Grand School backend ${PORT}-portda ishlamoqda`);

    initBot();
    startReminderCron();
  });
}

start().catch((err) => {
  console.error('[server] Ishga tushirishda xatolik:', err);
  process.exit(1);
});
