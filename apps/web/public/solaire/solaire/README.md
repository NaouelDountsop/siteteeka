# Site solaire — NestJS + React + Tailwind

## Lancer en local
```bash
# Terminal 1 — API (http://localhost:3000)
cd backend && npm install && npm run start:dev

# Terminal 2 — site (http://localhost:5173)
cd frontend && npm install && npm run dev
```

## À personnaliser
- `frontend/src/config.ts` : nom, WhatsApp, téléphone, horaires, adresse.
- `backend/src/data.ts` : kits et produits (remplacez par une base PostgreSQL/Prisma quand vous voulez).
- Les demandes de devis arrivent sur `POST /api/quotes` (journalisées pour l’instant ; branchez un e-mail ou une base ensuite).
