const { getBotInstance } = require('../bot/bot');

async function sendTelegramMessage(telegram_id, text) {
  try {
    const bot = getBotInstance();
    if (!bot) return;
    await bot.telegram.sendMessage(telegram_id, text);
  } catch (err) {
    console.error('[notification.service] Telegram xabar yuborishda xatolik:', err.message);
  }
}

module.exports = { sendTelegramMessage };
