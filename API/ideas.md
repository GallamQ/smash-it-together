<!-- * TODO : 1. Gestion des erreurs * -->
Actuel : Les erreurs sont gérées avec des messages génériques (Erreur interne au serveur !).
Amélioration : Ajouter une gestion centralisée des erreurs pour renvoyer des réponses plus uniformes et détaillées.
Exemple : Créer un middleware pour capturer toutes les erreurs et les formater.



<!-- * TODO : 2. Pagination et filtres * -->
Actuel : Les routes comme getAllPlayers ou getAllMatches renvoient tous les résultats.
Amélioration : Ajouter une pagination et des filtres pour éviter de renvoyer trop de données d'un coup.
Exemple : Ajouter des paramètres ?page=1&limit=10 pour paginer les résultats.



<!-- TODO : 3. Tests unitaires et d'intégration -->
Actuel : Pas de tests automatisés.
Amélioration : Ajouter des tests pour valider le bon fonctionnement des routes, middlewares et contrôleurs.
Exemple : Utiliser des outils comme Jest ou Mocha.



<!-- TODO : 4. Documentation -->
Actuel : Pas de documentation formelle.
Amélioration : Utiliser Swagger ou Postman pour documenter l'API.
Swagger permet de générer une documentation interactive pour tester les endpoints.



<!-- * TODO : 5. Sécurité avancée * -->
Actuel : Authentification JWT et contrôle des rôles.
Amélioration :
Ajouter un mécanisme de rafraîchissement des tokens (refresh tokens) pour prolonger les sessions utilisateur.
Implémenter des limites de requêtes (rate limiting) pour éviter les abus.



<!-- TODO : 6. Gestion du Win Rate -->
Ajouter un calcul de win rate et checker porofessor.gg pour le système de ranking.