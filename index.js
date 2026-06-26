const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'KingNetworktk.aternos.me',
  port: 23990,
  username: 'AFKBot123',
  auth: 'offline'
});

bot.on('login', () => {
  console.log('Conectando...');
});

bot.on('spawn', () => {
  console.log('¡Bot conectado!');
});

bot.on('end', () => {
  console.log('Desconectado. Reintentando en 10 segundos...');
  setTimeout(() => {
    process.exit(1);
  }, 10000);
});

bot.on('error', (err) => {
  console.log(err.message);
});
