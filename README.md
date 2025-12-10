# Smash it together

> Projet réalisé dans le cadre d'un exercice récapitulatif API/Angular

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)](https://nodejs.org/) [![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)](https://expressjs.com/) [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?logo=postgresql&logoColor=white)](https://www.postgresql.org/) [![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?logo=sequelize&logoColor=white)](https://sequelize.org/) [![Angular](https://img.shields.io/badge/Angular-DD0031?logo=angular&logoColor=white)](https://angular.io/) [![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/fr/docs/Web/HTML) [![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/fr/docs/Web/CSS) [![Monorepo](https://img.shields.io/badge/Monorepo-Repository-lightgrey)]() [![License](https://img.shields.io/badge/License-Usage%20priv%C3%A9-orange)]()

![Banner](./docs/screenshots/banner.png)

---

## Description

Après avoir découvert les bases de la programmation et du développement web, il était temps de se lancer sur des exercices plus concrets, impliquant des projets full stack. C'est avec **Angular** que nous avons fait nos premiers pas dans le domaine des frameworks, raison pour laquelle il est utilisé dans ce projet.

Cet exercice récapitulatif reprenait les mêmes consignes que pour les précédents : du moment que l'on utilise la technologie concernée, le contenu et le design sont au choix de chacun. Pour nous aiguiller, notre formateur nous avait proposé de réaliser **un outil de gestion de tournois d'échecs**.

Pour l'anecdote, avec les membres du groupe de cette formation DEV WEB FULL STACK, nous passions nos temps de midi à nous affronter sur **Super Smash Bros Ultimate**. Il m'est alors venu l'idée, pour ce projet récapitulatif, de joindre la proposition du formateur à ce passe-temps : un outil qui nous permettrait de gérer un historique des matches, d'organiser des tournois, d'afficher le profil des joueurs...

---

## Fonctionnalités

Avec un design basé sur les écrans de menu du jeu **Super Smash Bros Ultimate**, cet outil propose quatre sections différentes :
- nouvelle partie : génération d'une partie dans l'historique;
- historique des parties : consultation de l'historique des matches réalisés par les membres du groupe;
- joueurs : consultation de la liste des joueurs et de leur profil;
- tournoi : création d'un arbre de tournoi en fonction d'un nombre de joueurs défini.

---

## Statut du projet

Ce projet est un exercice pédagogique, non finalisé et sans objectif d’achèvement.  
Il n’est pas destiné à évoluer ni à être maintenu.

---

## Captures d'écran

### Écran d'accueil
![Landing page](./docs/screenshots/landing_page.png)
*Écran d'accueil de l'outil **Smash it together**.*

### Navigation du menu
![Selected menu](./docs/screenshots/selected_menu.png)
*Sélection de l'élément de menu "Joueurs".*

### Liste des joueurs
![Player list](./docs/screenshots/player_list.png)
*Écran d'affichage des joueurs enregistrés dans l'outil.*

### Création de profil
![New profile](./docs/screenshots/new_profile.png)
*Le joueur est libre de choisir le nom souhaité pour son compagnon à quatre pattes.*

### Liste des joueurs mise à jour
![New player](./docs/screenshots/new_player.png)
*Affichage de la liste des joueurs enregistrés après création d'un nouveau profil joueur.*

---

## Structure du projet

```
Smash It Together/
├── .gitignore
├── README.md
├── docs/
│   └── screenshots/
│       ├── banner.png
│       ├── landing_page.png
│       ├── selected_menu.png
│       ├── player_list.png
│       ├── new_profile.png
│       └── new_player.png
├── API/                          # backend (Node + TypeScript + Sequelize)
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── tsconfig.json
│   ├── README.md
│   ├── ideas.md
│   ├── db_querries.md
│   └── src/
│       ├── index.ts
│       ├── app.ts
│       ├── @types/
│       │   └── types.d.ts
│       ├── config/
│       │   └── db.ts
│       ├── models/
│       │   ├── index.ts
│       │   ├── player.model.ts
│       │   ├── match.model.ts
│       │   └── character.model.ts
│       ├── controllers/
│       │   ├── c_auth.ts
│       │   ├── c_players.ts
│       │   ├── c_matches.ts
│       │   └── c_characters.ts
│       ├── routes/
│       │   ├── auth.routes.ts
│       │   ├── players.routes.ts
│       │   ├── matches.routes.ts
│       │   └── characters.routes.ts
│       ├── middlewares/
│       │   ├── auth.middleware.ts
│       │   ├── error.middleware.ts
│       │   └── rateLimit.middleware.ts
│       ├── utils/
│       │   ├── logger.ts
│       │   └── mailer.ts
│       ├── validations/
│       │   ├── player.validation.ts
│       │   └── match.validation.ts
│       └── sql/
│           └── seed_characters.sql
├── Smashgular/                   # frontend (Angular)
│   ├── .gitignore
│   ├── package.json
│   ├── angular.json
│   ├── tsconfig.json
│   ├── README.md
│   └── src/
│       ├── index.html
│       ├── main.ts
│       ├── styles.css
│       ├── app/
│       │   ├── app.module.ts
│       │   ├── app-routing.module.ts
│       │   ├── components/
│       │   │   ├── landing/
│       │   │   │   ├── landing.component.ts
│       │   │   │   └── landing.component.html
│       │   │   ├── player-list/
│       │   │   └── match-history/
│       │   ├── services/
│       │   │   ├── api.service.ts
│       │   │   └── auth.service.ts
│       │   └── models/
│       │       ├── player.model.ts
│       │       └── match.model.ts
│       └── assets/
│           ├── fonts/
│           └── images/
└── .vscode/
    ├── settings.json
    ├── launch.json
    └── extensions.json
```

---

## License

Projet d'exercice, non destiné à la réutilisation.

---
## Auteur

**GallamQ** - [GitHub](https://github.com/GallamQ)

## Remerciements

[Technifutur](https://technifutur.be/) et ses formateurs


---

N'hésitez pas à star ⭐ le projet si celui-ci vous plait !