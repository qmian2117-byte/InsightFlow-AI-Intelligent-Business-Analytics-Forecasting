const net = require('net');

const host = 'db.lwmfsegysnhjnvctpago.supabase.co';
const port = 5432;

console.log(`Connecting to PostgreSQL host ${host}:${port}...`);

const socket = net.createConnection({ host, port, timeout: 5000 }, () => {
  console.log(`SUCCESS: Connected to PostgreSQL server on ${host}:${port}!`);
  socket.end();
});

socket.on('error', (err) => {
  console.error(`PostgreSQL socket connection error:`, err.message);
});

socket.on('timeout', () => {
  console.error(`PostgreSQL connection timed out.`);
  socket.destroy();
});
