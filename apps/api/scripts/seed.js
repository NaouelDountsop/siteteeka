const fs = require('node:fs');
const { Client } = require('pg');

const env = fs.readFileSync('apps/api/.env', 'utf8');
const connectionString = env
  .split(/\r?\n/)
  .find((line) => line.startsWith('DATABASE_URL='))
  ?.slice('DATABASE_URL='.length);

if (!connectionString) throw new Error('DATABASE_URL manquante dans apps/api/.env');

const categories = [
  'Panneaux solaires',
  'Batteries lithium',
  'Onduleurs hybrides',
  'Protections',
  'Câbles',
  'Fixation et structures',
];

const products = [
  ['p1', 'Panneau monocristallin 580 W', 'Panneaux solaires', 'Haut rendement, adapté aux toitures en tôle et en dalle.'],
  ['p2', 'Batterie lithium 5,12 kWh', 'Batteries lithium', 'Longue durée de vie, garantie 5 ans.'],
  ['p3', 'Onduleur hybride 4 KVA', 'Onduleurs hybrides', 'Gère panneaux, batteries et réseau.'],
  ['p4', 'Parafoudre DC', 'Protections', 'Protège l’installation contre les surtensions.'],
  ['p5', 'Câble solaire 6 mm²', 'Câbles', 'Résistant aux UV et à la chaleur.'],
  ['p6', 'Rails et crochets de toiture', 'Fixation et structures', 'Fixation pour toiture en tôle.'],
];

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

(async () => {
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();

  for (const name of categories) {
    await client.query(
      `INSERT INTO categories (name, slug, description, is_active)
       VALUES ($1, $2, NULL, TRUE)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, is_active = TRUE`,
      [name, slugify(name)],
    );
  }

  for (const [reference, name, category, description] of products) {
    const categoryResult = await client.query(
      'SELECT id FROM categories WHERE slug = $1',
      [slugify(category)],
    );
    await client.query(
      `INSERT INTO products (reference, name, slug, description, unit, is_published, is_featured, category_id)
       VALUES ($1, $2, $3, $4, 'UNITE', TRUE, FALSE, $5)
       ON CONFLICT (slug) DO UPDATE SET
         name = EXCLUDED.name,
         description = EXCLUDED.description,
         is_published = TRUE,
         category_id = EXCLUDED.category_id`,
      [reference, name, slugify(name), description, categoryResult.rows[0].id],
    );
  }

  await client.end();
  console.log('SEED_OK');
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
