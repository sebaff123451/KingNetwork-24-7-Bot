const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'KingNetworktk.aternos.me',
  port: 23990,
  username: 'AFKBOT',
  auth: 'offline'
});

bot.on('login', () => {
  console.log('Conectando...');
});

bot.on('spawn', () => {
  console.log('¡Bot conectado!');

  setInterval(() => {
    bot.setControlState('jump', true);

    setTimeout(() => {
      bot.setControlState('jump', false);
    }, 500);
  }, 5000); // Salta cada 5 segundos
});

bot.on('end', () => {
  console.log('Desconectado. Reintentando en 3 segundos...');
  setTimeout(() => {
    process.exit(1);
  }, 3000);
});

bot.on('error', (err) => {
  console.log(err.message);
});
