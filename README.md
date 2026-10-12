# Centrale Taxi VTC Paris

Monorepo : `apps/web` (site React/Vite) et `apps/api` (API Express + MySQL).

## Installation

```bash
npm install
cp apps/api/.env.example apps/api/.env   # puis renseigner les valeurs
```

## Base de données MySQL

1. Créer la base et un utilisateur :
   ```sql
   CREATE DATABASE centraletaxi CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'taxi'@'localhost' IDENTIFIED BY 'mot_de_passe';
   GRANT ALL ON centraletaxi.* TO 'taxi'@'localhost';
   ```
2. Renseigner `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` dans `apps/api/.env`.
3. Créer les tables : `npm run db:init --prefix apps/api` (ou importer `apps/api/src/db/schema.sql` dans phpMyAdmin).

## Lancement

```bash
npm run dev     # site (port 3000, proxy /hcgi/api vers l'API) + API (port 3001)
npm run build   # build du site dans dist/apps/web
npm start       # production : site compilé + API sur $PORT
```

## Déploiement sur Hostinger (application Node.js)

Une seule application Node sert le site **et** l'API (`/hcgi/api/...`).

| Champ hPanel | Valeur |
|---|---|
| Framework preset | Other |
| Node version | 22.x |
| Build command | `npm run build` |
| Package manager | npm |
| Output directory | `dist` |
| Entry file | `apps/api/src/main.js` |

Variables d'environnement à déclarer dans hPanel (voir `apps/api/.env.example`) :
`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `SMTP_SERVER`, `SMTP_PORT`,
`SMTP_EMAIL`, `SMTP_PASSWORD`, `SMTP_FROM_NAME`, `GOOGLE_PLACES_API_KEY`.

Les tables MySQL se créent en important `apps/api/src/db/schema.sql` dans phpMyAdmin.
