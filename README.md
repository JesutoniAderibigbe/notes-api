# Notes API

A RESTful API for managing personal notes, built with Node.js, Express, and MongoDB. Supports user registration, JWT-based authentication, and full CRUD operations on notes.

## Tech Stack

- **Node.js** + **Express** — server and routing
- **MongoDB** + **Mongoose** — database and ODM
- **bcryptjs** — password hashing
- **jsonwebtoken** — JWT auth
- **zod** — request body validation
- **dotenv** — environment variable management

## Getting Started

### Prerequisites

- Node.js installed
- A MongoDB connection URI (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### Installation

```bash
git clone https://github.com/your-username/notes-api.git
cd notes-api
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=3000
```

### Run the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server runs on `http://localhost:3000`.

---

## API Endpoints

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive a JWT token |

#### Register

```json
POST /api/auth/register
{
  "username": "john",
  "password": "password123"
}
```

#### Login

```json
POST /api/auth/login
{
  "username": "john",
  "password": "password123"
}
```

Response:
```json
{
  "message": "Login successful",
  "token": "<jwt_token>"
}
```

---

### Notes

All notes endpoints require authentication. Pass the token in the `Authorization` header:

```
Authorization: Bearer <jwt_token>
```

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes for the logged-in user |
| GET | `/api/notes/:id` | Get a single note by ID |
| POST | `/api/notes` | Create a new note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

#### Create a Note

```json
POST /api/notes
{
  "title": "My first note",
  "content": "Some content here"
}
```

#### Update a Note

```json
PUT /api/notes/:id
{
  "title": "Updated title",
  "content": "Updated content"
}
```

---

## Project Structure

```
notes-api/
├── index.js              # App entry point
├── routes/
│   ├── auth.js           # Auth routes (register, login)
│   └── notes.js          # Notes CRUD routes
├── middleware/
│   └── auth.js           # JWT protection middleware
├── model/
│   ├── user.js           # User schema
│   └── note.js           # Note schema
├── validators/
│   └── schema.js         # Zod validation schemas
└── package.json
```
