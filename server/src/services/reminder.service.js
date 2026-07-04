const cron = require('node-cron');
const paymentModel = require('../models/payment.model');
const miscModel = require('../models/misc.model');
const { sendTelegramMessage } = require('./notification.service');

// Har kuni GMT+5 bo'yicha soat 09:00 da ishga tushadi
function startReminderCron() {
  // '0 9 * * *' server vaqti UTC bo'lsa, Railway'da TZ=Asia/Tashkent qo'yiladi (railway.json / env)
  cron.schedule('0 9 * * *', async () => {
    try {
      const today = new Date().toISOString().slice(0, 10);

      // 1) Muddati o'tganlarni overdue qilish
      await paymentModel.markOverdueForPast(today);

      // 2) 3 kun ichida to'lov muddati keladiganlarga eslatma
      const upcoming = await paymentModel.upcomingDue(3);
      for (const p of upcoming) {
        const msg = `Hurmatli ${p.full_name}, "${p.month}" oyi uchun ${p.amount} so'm to'lov muddati ${p.due_date} sanasida tugaydi.`;
        await miscModel.createNotification({ user_id: p.student_id, type: 'payment_reminder', message: msg });
        if (p.telegram_id) {
          await sendTelegramMessage(p.telegram_id, msg);
        }
      }
      console.log(`[reminder-cron] ${upcoming.length} ta eslatma yuborildi`);
    } catch (err) {
      console.error('[reminder-cron] xatolik:', err.message);
    }
  }, {
    timezone: 'Asia/Tashkent'
  });
}

module.exports = { startReminderCron };
