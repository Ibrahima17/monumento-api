# Monumento API

API REST pour la gestion de monuments historiques, construite avec Node.js, Express, et MySQL.

## Fonctionnalités

- 🏛️ CRUD complet pour les monuments
- 📝 Gestion des anecdotes par monument
- 🔐 Authentification JWT
- ⭐ Système de favoris
- 🔄 Notifications temps réel (WebSocket)
- 📚 Documentation Swagger

## Technologies utilisées

- Node.js
- Express
- MySQL
- Sequelize (ORM)
- Socket.IO
- JWT pour l'authentification
- Swagger pour la documentation

## Prérequis

- Node.js (v14 ou supérieur)
- MySQL
- npm ou yarn

## Installation

1. Cloner le repository
```bash
git clone https://github.com/votre-username/monumento-api.git
cd monumento-api
```

2. Installer les dépendances
```bash
npm install
```

3. Configurer la base de données MySQL
- Créer une base de données nommée 'monumento'
- Configurer les credentials dans `src/db/sequelize.js`

4. Générer les clés JWT
```bash
# Générer une paire de clés RSA pour JWT
ssh-keygen -t rsa -b 4096 -m PEM -f src/auth/jwtRS256.key
# Ne pas ajouter de passphrase
openssl rsa -in src/auth/jwtRS256.key -pubout -outform PEM -out src/auth/jwtRS256.key.pub
```

5. Lancer l'application
```bash
npm run dev
```

L'API sera disponible sur `http://localhost:3000`

## Documentation API

La documentation Swagger est disponible à l'URL : `http://localhost:3000/api-docs`

## Routes principales

### Monuments
- GET `/api/monuments` - Liste tous les monuments
- GET `/api/monuments/:id` - Détails d'un monument
- POST `/api/monuments` - Crée un nouveau monument
- PUT `/api/monuments/:id` - Met à jour un monument
- DELETE `/api/monuments/:id` - Supprime un monument

### Authentification
- POST `/api/register` - Inscription
- POST `/api/login` - Connexion
- POST `/api/refresh-token` - Rafraîchit le token JWT

### Favoris
- GET `/api/favorites` - Liste les favoris de l'utilisateur
- POST `/api/favorites/:monumentId` - Ajoute un favori
- DELETE `/api/favorites/:monumentId` - Supprime un favori

### Anecdotes
- GET `/api/monuments/:id/anecdotes` - Liste les anecdotes d'un monument
- POST `/api/monuments/:id/anecdotes` - Ajoute une anecdote
- PUT `/api/anecdotes/:id` - Met à jour une anecdote
- DELETE `/api/anecdotes/:id` - Supprime une anecdote

## WebSocket Events

L'API utilise Socket.IO pour les notifications en temps réel :

- `newMonument` - Émis lorsqu'un nouveau monument est créé

## Tests

Pour tester les WebSockets, un fichier de test HTML est fourni :
```bash
# Ouvrir dans le navigateur
client/websocket-test.html
```

## License

MIT License
