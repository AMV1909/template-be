# Template Backend API

REST API for the template application, built with Hono and Bun.

## 📋 Prerequisites

Before you begin, make sure you have installed:

- **[Bun](https://bun.sh/)** (v1.0 or higher) - JavaScript runtime
- **[Docker](https://www.docker.com/)** and **Docker Compose** - For database services

## 🛠️ Tech Stack

| Technology         | Purpose                     |
| ------------------ | --------------------------- |
| **Bun**            | Runtime and package manager |
| **Hono**           | Web framework               |
| **Prisma**         | Database ORM                |
| **PostgreSQL**     | Primary database            |
| **Redis**          | Cache and rate limiting     |
| **Firebase Admin** | Authentication              |
| **Zod**            | Schema validation           |
| **Cloudflare R2**  | File storage                |
| **Sentry**         | Error monitoring            |

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone <repository-url>
cd template_be
```

### 2. Install dependencies

```bash
bun install
```

### 3. Configure environment variables

Create a `.env` file in the project root with the following variables:

```env
# Server
NODE_ENV=local
PORT=5000

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/db
REDIS_URL=redis://localhost:6379

# Cloudflare R2
R2_ACCESS_ENDPOINT=<your-r2-endpoint>
R2_ACCESS_KEY_ID=<your-access-key>
R2_SECRET_ACCESS_KEY=<your-secret-key>
R2_BUCKET_NAME=<bucket-name>

# Email (Gmail)
EMAIL_SENDER=<your-email@gmail.com>
PASSWORD_APP_GMAIL=<your-app-password>

# Sentry
SENTRY_DSN=<your-sentry-dsn>
```

### 4. Configure Firebase

Make sure you have the `firebase.env.json` file with your Firebase Admin SDK credentials.

### 5. Start Docker services

```bash
make start
```

This command starts:

- **PostgreSQL** on port `5432`
- **Redis** on port `6379`

### 6. Run database migrations

```bash
bunx prisma migrate dev
```

### 7. Start the development server

```bash
bun dev
```

The server will be available at: **http://localhost:5000**

## 📜 Available Scripts

| Command       | Description                                      |
| ------------- | ------------------------------------------------ |
| `bun dev`     | Start server in development mode with hot reload |
| `bun start`   | Start server in production mode                  |
| `bun testing` | Run tests                                        |

## 🐳 Docker Commands (Makefile)

| Command          | Description                                    |
| ---------------- | ---------------------------------------------- |
| `make start`     | Start Docker containers (PostgreSQL and Redis) |
| `make stop`      | Stop containers                                |
| `make restart`   | Restart containers                             |
| `make clean`     | Stop and remove volumes (⚠️ deletes data)      |
| `make redis-cli` | Access Redis CLI                               |

## 🗄️ Prisma Commands

```bash
# Generate Prisma client
bunx prisma generate

# Run migrations
bunx prisma migrate dev

# Open Prisma Studio (database GUI)
bunx prisma studio

# Reset database
bunx prisma migrate reset
```

## 📁 Project Structure

```
template_be/
├── prisma/
│   ├── migrations/       # Database migrations
│   └── schema.prisma     # Database schema
├── src/
│   ├── config/           # Configurations (env, firebase, prisma, etc.)
│   ├── features/         # API modules
│   │   ├── healthCheck/  # Health check endpoint
│   │   ├── signedUrl/    # Signed URLs for R2
│   │   └── v1/           # API version 1
│   │       ├── auth/     # Authentication
│   │       ├── todos/    # Task management
│   │       └── users/    # User management
│   ├── lib/              # Utilities and libraries
│   ├── middlewares/      # Middlewares (auth, sentry)
│   ├── routes/           # Route definitions
│   ├── scripts/          # Utility scripts
│   ├── shared/           # Shared code
│   └── index.ts          # Entry point
├── docker-compose.yml    # Docker configuration
├── Makefile              # Make commands
└── package.json          # Project dependencies
```

## 📚 API Documentation

API documentation is available at (when server is running):

| URL                              | Description                           |
| -------------------------------- | ------------------------------------- |
| http://localhost:5000/api/ui     | Scalar UI (interactive documentation) |
| http://localhost:5000/api/docs   | OpenAPI JSON specification            |
| http://localhost:5000/api/health | Health check endpoint                 |

## 🧪 Testing

```bash
# Run all tests
bun testing
```

## 🔧 Troubleshooting

### Docker containers won't start

```bash
# Verify Docker is running
docker info

# Check the logs
docker compose logs
```

### Database connection error

```bash
# Verify PostgreSQL is running
docker ps

# Make sure DATABASE_URL is correct
echo $DATABASE_URL
```

### Prisma can't find the database

```bash
# Regenerate Prisma client
bunx prisma generate

# Run migrations
bunx prisma migrate dev
```
