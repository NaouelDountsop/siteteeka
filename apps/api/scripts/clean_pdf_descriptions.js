const fs = require('node:fs');
const { Client } = require('pg');

const env = fs.readFileSync('apps/api/.env', 'utf8');
const connectionString = env
  .split(/\r?\n/)
  .find((line) => line.startsWith('DATABASE_URL='))
  ?.slice('DATABASE_URL='.length);

if (!connectionString) throw new Error('DATABASE_URL manquante');

(async () => {
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();
  const result = await client.query(
    'UPDATE products SET description = NULL WHERE description LIKE $1',
    ['Article %importé depuis%'],
  );
  await client.end();
  console.log(JSON.stringify({ cleaned: result.rowCount }));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
