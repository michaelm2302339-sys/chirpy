# Chirpy

Chirpy is a backend REST API clone of a Twitter-like social network. This is a **Boot.dev guided project** built to demonstrate web application design, database persistence, RESTful API design, token-based authentication, subscription webhooks, and modern testing practices using Node.js, TypeScript, and Drizzle ORM.

## Tech Stack
* **Runtime**: [Node.js](https://nodejs.org/) (Version locked via `.nvmrc`)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Framework**: [Express.js](https://expressjs.com/)
* **Database & ORM**: [PostgreSQL](https://www.postgresql.org/) with [Drizzle ORM](https://orm.drizzle.team/)
* **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/) & cryptographically secure random refresh tokens stored in the database
* **Cryptography**: [Argon2](https://github.com/ranisalt/node-argon2) for password hashing
* **Test Runner**: [Vitest](https://vitest.dev/)

---

## Features
- **User Authentication**:
  - Secure registration with Argon2 password hashing.
  - Login returns short-lived JWT access tokens and long-lived database-backed refresh tokens.
  - Token refresh and revocation (logout) capabilities.
- **Chirps Management**:
  - Retrieve all chirps or query a single chirp by ID.
  - Authenticated users can create chirps.
  - Profanity filtering replacing forbidden words (e.g., `kerfuffle`, `sharbert`, `fornax`) with `****`.
- **Chirpy Red (Premium Tier Upgrade)**:
  - Supports webhook validation with API Key authentication (`ApiKey <key>`).
  - Upgrade user status to premium `isChirpyRed` when payment events are received.
- **Admin Utilities**:
  - Track application usage hits via middleware.
  - Database reset capability for testing (only available in `dev` environments).

---

## Database Schema

```mermaid
erDiagram
    users ||--o{ chirps : "author of"
    users ||--o{ refresh_tokens : "has"
    
    users {
        uuid id PK
        timestamp created_at
        timestamp updated_at
        varchar email UK
        varchar hashedPassword
        boolean isChirpyRed
    }
    
    chirps {
        uuid id PK
        timestamp created_at
        timestamp updated_at
        text body
        uuid user_id FK
    }
    
    refresh_tokens {
        varchar token UK
        timestamp created_at
        timestamp updated_at
        uuid user_id FK
        timestamp expires_at
        timestamp revoked_at
    }
```

---

## Getting Started

### Prerequisites
- Node.js (matching `.nvmrc` version)
- PostgreSQL running locally or via Docker

### 1. Installation
Clone the repository, configure NVM, and install dependencies:
```bash
nvm use
npm install
```

### 2. Environment Configuration
Copy the template `.env.example` to `.env` and fill out your variables:
```bash
cp .env.example .env
```
Ensure you have the following variables set:
* `DB_URL`: Connection string for PostgreSQL (e.g., `postgres://user:pass@localhost:5432/dbname`)
* `PORT`: Server port (e.g., `8080`)
* `PLATFORM`: Running environment (e.g., `dev`)
* `JWT_SECERET`: Cryptographic key for signing JWTs
* `POLKA_KEY`: API key for webhook validation

### 3. Database Migrations
Initialize database schemas and apply pending migrations:
```bash
# Generate SQL migrations from the Drizzle schema
npm run generate

# Apply migrations to the database
npm run migrate
```

---

## Running the Application

### Development Server
Starts the application in development mode with automatic rebuilds:
```bash
npm run dev
```

### Build and Production Start
Compiles TypeScript to JavaScript and starts the server from the `dist` directory:
```bash
npm run build
npm start
```

### Run Tests
Executes the integration and unit tests using Vitest:
```bash
npm run test
```

---

## API Reference

### Authentication
* `POST /api/users` - Register a user.
* `PUT /api/users` - Update email and password (requires valid `Bearer <access_token>`).
* `POST /api/login` - Authenticate a user and receive access and refresh tokens.
* `POST /api/refresh` - Refresh an expired access token (requires valid `Bearer <refresh_token>`).
* `POST /api/revoke` - Revoke a refresh token / log out (requires valid `Bearer <refresh_token>`).

### Chirps
* `GET /api/chirps` - Fetch all chirps.
* `GET /api/chirps/:chirpId` - Retrieve a single chirp by its ID.
* `POST /api/chirps` - Create a chirp (requires valid `Bearer <access_token>`).

### Webhooks
* `POST /api/polka/webhooks` - Endpoint for premium upgrades (requires `Authorization: ApiKey <polkaKey>`).

### Admin & Metrics
* `GET /admin/metrics` - HTML dashboard containing visitor counts.
* `POST /admin/reset` - Deletes all users and resets visitors count (restricted to `dev` platform).
