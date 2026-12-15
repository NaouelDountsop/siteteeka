const fs = require('node:fs');
const { Client } = require('pg');

const env = fs.readFileSync('apps/api/.env', 'utf8');
const connectionString = env
  .split(/\r?\n/)
  .find((line) => line.startsWith('DATABASE_URL='))
  ?.slice('DATABASE_URL='.length);

if (!connectionString) throw new Error('DATABASE_URL manquante dans apps/api/.env');

const articles = JSON.parse(
  fs.readFileSync('apps/api/scripts/pdf_articles.json', 'utf8'),
);

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 235);

const familyCategories = [
  'Panneaux solaires',
  'Batteries au lithium',
  'Batteries à gel',
  'Onduleurs hybrides',
  'Systèmes de stockage tout-en-un',
  'Accessoires de protection',
  'Câbles',
  'Montage et structures',
  'Pompage solaire et éclairage',
  'Vidéosurveillance',
  'Réseau informatique',
  'Équipements audio, vidéo et informatique',
  'Électroménager',
  'Électricité et énergie',
  'Éclairage',
  'Divers',
];

function articleFamily(article) {
  const text = `${article.name} ${article.reference}`.toUpperCase();
  const first = article.name.split(/\s+/)[0].toUpperCase();

  if (/\b(PANNEAU|PANNEAUX|SOLAR\s+PANEL|SOLAR\s+PUMP)\b/.test(text)) {
    if (/PANEL|PANNEAU/.test(text)) return 'Panneaux solaires';
  }
  if (/SOLAR\s+PUMP|POMPE/.test(text)) return 'Pompage solaire et éclairage';
  if (/BATTERIE|BATTERY|BMS/.test(text)) {
    if (/GEL|OPzS|OPZV/.test(text)) return 'Batteries à gel';
    return 'Batteries au lithium';
  }
  if (/ONDULEUR|INVERTEUR/.test(text)) return 'Onduleurs hybrides';
  if (/REGULATEUR|CONTRÔLEUR|CONTROLEUR|CHARGE/.test(text) && /SOLAR|CHARGE|MPPT|POMPE/.test(text)) {
    return 'Onduleurs hybrides';
  }
  if (/PROTECTEUR|PARAFOUDRE|DISJONCTEUR|FUSIBLE|COFFRE|ACCESS/.test(text)) {
    return 'Accessoires de protection';
  }
  if (/\b(CABLE|CORDON|RALLONGE|COSSE|FICHE|CONNECTEUR|SERTISSEUR|ETAIN|FER)\b/.test(text)) return 'Câbles';
  if (/RAIL|SUPPORT|MONTAGE|ATTACHE|STRUCTURE/.test(text)) return 'Montage et structures';
  if (/CAMERA|NVR|DVR|XVR|SIRENE|INTERPHONE|FINGER|CENTRALE|DETECTEUR/.test(text)) return 'Vidéosurveillance';
  if (/ROUTEUR|RANGE|SWITCH|INJECTEUR|NANO|ANTENNE|MODEM|CPL/.test(text)) return 'Réseau informatique';
  if (/TV|TELEPHONE|PROJECTEUR|MONITEUR|IMPRIMANTE|AMPLI|SOURIS|CLAVIER|LECTEUR|MEDIA|BOX/.test(text)) {
    return 'Équipements audio, vidéo et informatique';
  }
  if (/REFRIGIRATEUR|CONGELATEUR|CAFETIERE|CUISINIERE|OVEN|MOULINEX|COMPRESSEUR|VENTILATEUR|SOUFLEUR|TONDEUSE/.test(text)) {
    return 'Électroménager';
  }
  if (/LAMPADAIRE|AMPOULE|DOUILLE|LAMPE|LUMINAIRE|PROJECTEUR/.test(text)) return 'Éclairage';
  if (/GENERATEUR|COMPTEUR|MULTIMETRE|TESTEUR|ALIMENTATION|ALIM/.test(text)) return 'Électricité et énergie';

  if (['CAMERA','NVR','DVR/XVR','SIRENE','INTERPHONE'].includes(first)) return 'Vidéosurveillance';
  if (['ROUTEUR','SWITCH','RANGE','NANO'].includes(first)) return 'Réseau informatique';
  if (['TV','PROJECTEUR','IMPRIMANTE','MONITEUR'].includes(first)) return 'Équipements audio, vidéo et informatique';
  if (['BATTERIE','BMS'].includes(first)) return 'Batteries au lithium';
  if (['SOLAR','PANNEAUX'].includes(first)) return 'Panneaux solaires';
  if (['ONDULEUR','INVERTEUR','REGULATEUR'].includes(first)) return 'Onduleurs hybrides';
  if (['CABLE','CORDON','RALLONGE','FICHE','COSSE','CONNECTEUR'].includes(first)) return 'Câbles';

  return 'Divers';
}

(async () => {
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();

  for (const name of familyCategories) {
    await client.query(
      `INSERT INTO categories (name, slug, description, is_active)
       VALUES ($1, $2, NULL, TRUE)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, is_active = TRUE`,
      [name, slugify(name)],
    );
  }

  const categoryCache = new Map();
  let imported = 0;
  let updated = 0;
  let errors = 0;

  for (const article of articles) {
    try {
      const family = articleFamily(article);
      let categoryId = categoryCache.get(family);

      if (!categoryId) {
        const categoryResult = await client.query(
          'SELECT id FROM categories WHERE slug = $1',
          [slugify(family)],
        );
        categoryId = categoryResult.rows[0]?.id;
        if (!categoryId) throw new Error(`Catégorie introuvable: ${family}`);
        categoryCache.set(family, categoryId);
      }

      const name = article.name.replace(/\s+/g, ' ').trim();
      let slug = slugify(`${name}-${article.reference}`);
      if (!slug) slug = slugify(article.reference);

      const existing = await client.query('SELECT id FROM products WHERE slug = $1', [slug]);
      if (existing.rows.length > 0) {
        await client.query(
          `UPDATE products SET
             reference = $1,
             name = $2,
             description = $3,
             unit = $4,
             internal_price = $5,
             is_published = TRUE,
             category_id = $6
           WHERE slug = $7`,
          [
            article.reference,
            name,
            null,
            article.unit,
            article.internalPrice,
            categoryId,
            slug,
          ],
        );
        updated++;
      } else {
        await client.query(
          `INSERT INTO products
             (reference, name, slug, description, unit, internal_price, is_published, is_featured, category_id)
           VALUES ($1, $2, $3, $4, $5, $6, TRUE, FALSE, $7)`,
          [
            article.reference,
            name,
            slug,
            null,
            article.unit,
            article.internalPrice,
            categoryId,
          ],
        );
        imported++;
      }
    } catch (error) {
      errors++;
      console.error(`Erreur import ${article.reference}:`, error.message);
    }
  }

  await client.end();
  console.log(JSON.stringify({ imported, updated, errors, total: articles.length }));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
