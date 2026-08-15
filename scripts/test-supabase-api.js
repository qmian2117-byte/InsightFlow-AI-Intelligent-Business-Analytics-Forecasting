const https = require('https');

const url = 'https://lwmfsegysnhjnvctpago.supabase.co/rest/v1/';

console.log(`Connecting to Supabase REST endpoint: ${url}`);

https.get(url, (res) => {
  console.log(`Supabase REST Endpoint HTTP Status: ${res.statusCode} ${res.statusMessage}`);
  console.log(`Connection to Supabase Server: SUCCESSFUL!`);
  res.on('data', (d) => {
    process.stdout.write(d);
  });
}).on('error', (e) => {
  console.error(`Connection failed:`, e);
});
