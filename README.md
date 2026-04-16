# Backend Express - Clean Architecture

## Description

This project is a backend API built with Express.js following clean code principles and a modular architecture.

* Separation of concerns (routes, controllers, services)
* Centralized error handling
* Scalable and maintainable structure

---

## Project Structure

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

## Installation

```bash
npm install
```

---

## Run the Project

### Development mode (with auto-reload)

```bash
npm run dev
```

### Production mode

```bash
npm start
```

---

## Base URL

```
http://localhost:3000/api
```

---

## Endpoints

### Health Check

```http
GET /api/health
```

Response:

```json
{
  "success": true,
  "message": "API is running"
}
```

---

### Users

#### Get all users

```http
GET /api/users
```

---

#### Get user by ID

```http
GET /api/users/:id
```

Example:

```
GET /api/users/1
```

---

#### Create user

```http
POST /api/users
```

Body:

```json
{
  "name": "Sam",
  "email": "sam@example.com"
}
```

---

## Error Handling

All errors are handled through a centralized middleware.

Standard format:

```json
{
  "success": false,
  "message": "Error message"
}
```

---

## Environment Variables

Create a `.env` file:

```env
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

---

## Architecture

* Routes: define endpoints
* Controllers: handle requests and responses
* Services: contain business logic
* Repositories: handle data access
* Middlewares: manage errors, 404, and other concerns

---

## Best Practices Applied

* Modular and scalable structure
* Separation of concerns
* Centralized error handling
* Use of ES Modules
* Centralized configuration

---

## Possible Improvements

* Authentication (JWT)
* Testing (Jest / Supertest)
* Database integration (PostgreSQL / MongoDB)
* API documentation (Swagger)
* Request validation (Joi / Zod)

---

## Author

Express backend project structured as a clean and scalable foundation.
