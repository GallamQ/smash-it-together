# Smashgular

> Frontend Angular du projet "Smash It Together".

Prérequis
- Node.js (LTS) et npm
- Angular CLI : npm install -g @angular/cli

Installation
```powershell
cd Smashgular
npm install
```

Lancer en développement
```powershell
npm start
# ou
npx ng serve
```
Accéder ensuite : http://localhost:4200/

Build production
```powershell
npm run build
# ou
npx ng build --configuration production
```
Les artefacts sont générés dans `dist/`.

Tests unitaires
```powershell
npm test
# ou
npx ng test
```

Tests end-to-end
```powershell
npm run e2e
# ou
npx ng e2e
```

Configuration API (développement)
- Définir l'URL de l'API dans `src/environments/environment.ts` ou utiliser un fichier `proxy.conf.json` et lancer :
```powershell
npx ng serve --proxy-config proxy.conf.json
```