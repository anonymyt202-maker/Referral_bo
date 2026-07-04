const { Telegraf, Markup } = require('telegraf');
require('dotenv').config();

let botInstance = null;

function initBot() {
  const token = process.env.BOT_TOKEN;
  const webappUrl = process.env.WEBAPP_URL;

  if (!token) {
    console.warn('[bot] BOT_TOKEN topilmadi, bot ishga tushmadi');
    return null;
  }

  const bot = new Telegraf(token);

  bot.start((ctx) => {
    ctx.reply(
      `Assalomu alaykum, ${ctx.from.first_name}! \n\n"Grand School" boshqaruv tizimiga xush kelibsiz. Quyidagi tugma orqali tizimga kiring.`,
      Markup.inlineKeyboard([
        Markup.button.webApp('🚀 Tizimga kirish', webappUrl)
      ])
    );
  });

  bot.command('login', (ctx) => {
    ctx.reply(
      'Tizimga kirish uchun tugmani bosing:',
      Markup.inlineKeyboard([
        Markup.button.webApp('🚀 Grand School', webappUrl)
      ])
    );
  });

  bot.catch((err) => {
    console.error('[bot] xatolik:', err);
  });

  bot.launch();
  console.log('[bot] Telegram bot ishga tushdi (webapp kirish nuqtasi sifatida)');

  botInstance = bot;

  process.once('SIGINT', () => bot.stop('SIGINT'));
  process.once('SIGTERM', () => bot.stop('SIGTERM'));

  return bot;
}

function getBotInstance() {
  return botInstance;
}

module.exports = { initBot, getBotInstance };
