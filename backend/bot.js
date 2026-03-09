require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

// Get credentials from .env
const token = process.env.BOT_TOKEN;
const webAppUrl = process.env.WEBAPP_URL || 'https://example.com/replace-with-ngrok';

if (!token || token === 'your_telegram_bot_token_here') {
    console.error('ERROR: You must define a real BOT_TOKEN in backend/.env');
    process.exit(1);
}

// Create a bot that uses 'polling' to fetch new updates
const bot = new TelegramBot(token, { polling: true });

console.log('Telegram Bot is starting...');
console.log(`Configured WebApp URL: ${webAppUrl}`);

// Listen for any kind of message. 
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;

    bot.sendMessage(chatId, 'Welcome to LuxeNails! 💅\nBook your manicure easily via our Web App:', {
        reply_markup: {
            inline_keyboard: [
                [{
                    text: 'Open Booking App',
                    web_app: { url: webAppUrl }
                }]
            ]
        }
    });
});

console.log('Bot is running and listening for /start');
