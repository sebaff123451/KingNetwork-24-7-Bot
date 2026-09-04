const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'survival-ZzzXD.aternos.me',
  port: 62571,
  username: 'AFKBOT247',
  auth: 'offline'
});

bot.on('login', () => {
  console.log('Conectando...');
});

bot.on('spawn', () => {
  console.log('¡Bot conectado!');

  // Espera 3 segundos y se registra en AuthMe
  setTimeout(() => {
    bot.chat('/login afkbot123');
  }, 3000);

  // Salta cada 5 segundos
  setInterval(() => {
    bot.setControlState('jump', true);

    setTimeout(() => {
      bot.setControlState('jump', false);
    }, 500);
  }, 5000);
});

bot.on('end', () => {
  console.log('Desconectado. Reintentando en 3 segundos...');
  setTimeout(() => {
    process.exit(1);
  }, 3000);
});

bot.on('error', (err) => {
  console.log('ERROR:', err);
});

bot.on('kicked', (reason) => {
  console.log('KICKED:', reason);
});
