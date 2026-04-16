# 🚀 Backend Express - Clean Architecture

## 📌 Description

Ce projet est une API backend construite avec **Express.js** en suivant des principes de **clean code** et une architecture modulaire :

* Séparation des responsabilités (routes, controllers, services…)
* Gestion centralisée des erreurs
* Structure scalable et maintenable

---

## 📁 Structure du projet

```bash
.
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   └── env.js
│   ├── routes/
│   │   ├── index.routes.js
│   │   └── user.routes.js
│   ├── controllers/
│   │   └── user.controller.js
│   ├── services/
│   │   └── user.service.js
│   ├── repositories/
│   │   └── user.repository.js
│   ├── middlewares/
│   │   ├── error.middleware.js
│   │   └── not-found.middleware.js
│   ├── utils/
│   │   └── ApiError.js
│   └── validators/
│
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Installation

```bash
npm install
```

---

## ▶️ Lancer le projet

### Mode développement (avec reload automatique)

```bash
npm run dev
```

### Mode production

```bash
npm start
```

---

## 🌐 URL de base

```
http://localhost:3000/api
```

---

## 📡 Endpoints à tester

### 🟢 Health check

```http
GET /api/health
```

Réponse :

```json
{
  "success": true,
  "message": "API is running"
}
```

---

### 👤 Users

#### 🔹 Get tous les users

```http
GET /api/users
```

---

#### 🔹 Get user par ID

```http
GET /api/users/:id
```

Exemple :

```
GET /api/users/1
```

---

#### 🔹 Créer un user

```http
POST /api/users
```

Body :

```json
{
  "name": "Sam",
  "email": "sam@example.com"
}
```

---

## ⚠️ Gestion des erreurs

Toutes les erreurs sont centralisées via un middleware :

Format standard :

```json
{
  "success": false,
  "message": "Error message"
}
```

---

## 🔧 Variables d’environnement

Créer un fichier `.env` :

```env
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

---

## 🧱 Architecture

* **Routes** → définissent les endpoints
* **Controllers** → gèrent les requêtes/réponses
* **Services** → logique métier
* **Repositories** → accès aux données
* **Middlewares** → erreurs, 404, etc.

---

## ✅ Bonnes pratiques appliquées

* Structure modulaire et scalable
* Séparation des responsabilités
* Middleware d’erreur centralisé
* Utilisation des ES Modules
* Configuration centralisée

---

## 🚀 Améliorations possibles

* 🔒 Authentification (JWT)
* 🧪 Tests (Jest / Supertest)
* 🗄️ Base de données (PostgreSQL / MongoDB)
* 📘 Documentation API (Swagger)
* 🛡️ Validation (Joi / Zod)

---

## 👨‍💻 Auteur

Projet backend Express structuré pour servir de base clean et évolutive.
