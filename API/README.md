# API — Smash It Together

> Backend Node + TypeScript + Express + Sequelize.

Prérequis
- Node.js (LTS) et npm
- PostgreSQL

Installation
```powershell
cd .\API
npm install
copy .env.example .env
```

Variables d'environnement
- DATABASE_URL=postgres://user:pass@host:port/db
- PORT=3000
- JWT_SECRET=une_chaine_secrete
- SMTP_HOST=
- SMTP_PORT=
- SMTP_USER=
- SMTP_PASS=

Scripts
```powershell
npm run dev
npm run build
npm start
npm run clear
```

Base de données
- Migrations / seeders ou fichiers SQL dans `src/sql/` (ex: `seed_characters.sql`).

Démarrage rapide (développement)
```powershell
cd .\API
npm install
copy .env.example .env
npm run dev
```

Auteur
- GallamQ — https://github.com/GallamQ