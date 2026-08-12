# Keepsake Backend — Digital Legacy API

The backend for the Digital Legacy & Memory Platform.

## Tech Stack

- **Node.js** + **Express.js** — web server
- **TypeScript** — type-safe code
- **Prisma ORM** — database access
- **PostgreSQL** — database
- **JWT** — authentication (coming soon)
- **bcrypt** — password hashing (coming soon)
- **Zod** — request validation (coming soon)

## Getting Started

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Then edit `.env`:

```
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/keepsake
JWT_SECRET=your-secret-key-here
CLIENT_URL=http://localhost:5173
```

- **PORT** — the port the server runs on (default: 5000)
- **DATABASE_URL** — your PostgreSQL connection string
- **JWT_SECRET** — a random string used for auth tokens
- **CLIENT_URL** — the frontend URL for CORS

### 3. Generate Prisma Client

```bash
npm run prisma:generate
```

### 4. Run Database Migrations

```bash
npm run prisma:migrate
```

### 5. Start the Server

Development (auto-reload on changes):

```bash
npm run dev
```

Production:

```bash
npm run build
npm run start
```

### 6. Verify It Works

Open this URL in your browser or terminal:

```
http://localhost:5000/api/health
```

You should see:

```json
{
  "status": "ok",
  "message": "Digital Legacy API is running"
}
```

## Project Structure

```
backend/
├── src/
│   ├── config/          # Environment + Prisma setup
│   ├── middleware/       # Express middleware (error handling, 404)
│   ├── routes/           # URL route definitions
│   ├── controllers/      # Handle HTTP requests and responses
│   ├── services/         # Business logic (coming soon)
│   ├── utils/            # Helper functions
│   ├── validators/       # Request validation schemas (coming soon)
│   ├── app.ts            # Express app configuration
│   └── server.ts         # Server startup
├── prisma/
│   └── schema.prisma     # Database schema
├── .env.example          # Copy this to .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## NPM Scripts

| Script                  | Description                          |
|-------------------------|--------------------------------------|
| `npm run dev`           | Start in development mode (auto-reload) |
| `npm run build`         | Compile TypeScript to JavaScript     |
| `npm run start`         | Run the compiled production build    |
| `npm run prisma:generate` | Generate Prisma client            |
| `npm run prisma:migrate`  | Run database migrations           |

## API Endpoints

| Method | Path             | Description                |
|--------|------------------|----------------------------|
| GET    | `/api/health`    | Health check (no auth)     |

More endpoints coming in future stages.
