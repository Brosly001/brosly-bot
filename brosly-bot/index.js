// Import Telegraf library
const { Telegraf } = require('telegraf');

// 🧠 Replace YOUR_BOT_TOKEN_HERE with your actual token from BotFather
const bot = new Telegraf('YOUR_BOT_TOKEN_HERE');

// 👋 When a user starts the bot
bot.start((ctx) => ctx.reply('🎬 Welcome to Brosly Media Bot!'));

// ℹ️ When a user types /help
bot.help((ctx) => ctx.reply('Send /start to begin or just say hi 👋'));

// 💬 When a user sends any text message
bot.on('text', (ctx) => {
  ctx.reply(`You said: "${ctx.message.text}"`);
});

// 🚀 Launch the bot
bot.launch();

console.log('✅ Brosly Bot is now running...');
