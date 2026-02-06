# NOC Stack

A full-stack web application for Norton Owners Club, built with FastAPI, Next.js, and PostgreSQL.

## Architecture

The application follows a three-tier architecture with containerized services:

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│                    http://localhost:3000                     │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    Web Service (Next.js)                     │
│  - Frontend UI (React/Next.js 14)                           │
│  - API Proxy Routes (/api/*)                                │
│  - Server-side rendering                                     │
│  Port: 3000                                                  │
└──────────────────────────┬──────────────────────────────────┘
                           │ Internal Network
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   API Service (FastAPI)                      │
│  - REST API endpoints                                        │
│  - JWT authentication                                        │
│  - Business logic                                            │
│  Port: 8000 (internal only)                                 │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                Database (PostgreSQL 16)                      │
│  - User data                                                 │
│  - Application data                                          │
│  Port: 5432 (exposed for debugging)                         │
└─────────────────────────────────────────────────────────────┘
```

### Tech Stack

**Frontend (Web)**
- Next.js 14 with App Router
- React 18
- TypeScript
- CSS Variables for theming

**Backend (API)**
- FastAPI (Python)
- SQLAlchemy ORM
- Pydantic for validation
- JWT authentication (python-jose)
- Bcrypt password hashing

**Database**
- PostgreSQL 16 Alpine

**Infrastructure**
- Docker & Docker Compose
- Dev Containers support

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- Git (for cloning the repository)
- 4GB+ RAM available for Docker
- Ports 3000, 5432 available on your machine

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd noc-stack
```

### 2. Environment Configuration

Create a `.env` file in the project root (already included):

```env
POSTGRES_DB=noc
POSTGRES_USER=noc
POSTGRES_PASSWORD=nocpassword
```

**Note:** Change these values for production deployments.

### 3. Start the Application

```bash
docker compose up -d --build
```

This will:
- Build the web and api Docker images
- Pull the PostgreSQL image
- Start all three services
- Create the database tables automatically

### 4. Verify Services are Running

```bash
docker compose ps
```

You should see all three services up and healthy:
- `noc-stack-web-1` - Running on port 3000
- `noc-stack-api-1` - Running internally
- `noc-stack-db-1` - Running on port 5432

### 5. Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

You should see the Norton main menu with navigation tiles.

## Development Workflow

### Viewing Logs

```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f web
docker compose logs -f api
docker compose logs -f db
```

### Stopping the Application

```bash
docker compose down
```

### Restarting Services

```bash
# Restart all services
docker compose restart

# Restart specific service
docker compose restart api
```

### Rebuilding After Code Changes

The services use volume mounts, so most code changes are reflected immediately:
- **Web**: Next.js hot-reload picks up changes automatically
- **API**: Uvicorn auto-reload detects Python file changes

If you modify dependencies (package.json or requirements.txt), rebuild:

```bash
docker compose up -d --build
```

### Accessing the Database

```bash
# Connect via psql
docker compose exec db psql -U noc -d noc

# Or use any PostgreSQL client
Host: localhost
Port: 5432
Database: noc
User: noc
Password: nocpassword
```

## Project Structure

```
noc-stack/
├── api/                          # FastAPI backend
│   ├── app/
│   │   ├── main.py              # FastAPI app & routes
│   │   ├── auth.py              # Authentication logic
│   │   ├── db.py                # Database configuration
│   │   └── models.py            # SQLAlchemy models
│   ├── Dockerfile
│   └── requirements.txt
├── web/                          # Next.js frontend
│   ├── src/
│   │   ├── app/                 # App router pages
│   │   │   ├── page.tsx         # Home page
│   │   │   ├── login/           # Login page
│   │   │   ├── support/         # Support page
│   │   │   └── api/             # API proxy routes
│   │   ├── components/          # React components
│   │   │   ├── AppShell.tsx     # Layout wrapper
│   │   │   ├── TileGrid.tsx     # Navigation tiles
│   │   │   └── BackButton.tsx   # Navigation helper
│   │   └── styles/
│   │       └── app.css          # Global styles
│   ├── Dockerfile
│   ├── package.json
│   └── next.config.js
├── .devcontainer/                # VS Code dev container
│   └── devcontainer.json
├── .env                          # Environment variables
├── .gitignore
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Authentication

```
POST /auth/register
Body: { "username": "string", "password": "string" }
Response: { "access_token": "string", "token_type": "bearer" }

POST /auth/login
Body: { "username": "string", "password": "string" }
Response: { "access_token": "string", "token_type": "bearer" }
```

### Bikes

```
POST /me/bikes
Headers: Authorization: Bearer <token>
Body: { "forename": "string", "year": "string", "model": "string", "reg": "string" }
```

## User Registration & Login

1. Navigate to http://localhost:3000/login
2. Enter a username and password
3. Click "Register" to create a new account
4. Your JWT token will be saved to localStorage
5. You'll be redirected to the home page
6. Your username will appear in the top-right corner of the navbar

## Development with VS Code Dev Containers

This project includes Dev Container configuration:

1. Open the project in VS Code
2. Install the "Dev Containers" extension
3. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
4. Select "Dev Containers: Reopen in Container"
5. VS Code will build and open the project in a containerized environment

## Troubleshooting

### Ports Already in Use

If you see port conflict errors:

```bash
# Find and stop processes using the ports
lsof -ti:3000 | xargs kill -9
lsof -ti:5432 | xargs kill -9
```

### Services Not Starting

```bash
# Clean up and restart
docker compose down -v
docker compose up -d --build
```

### Database Connection Issues

Ensure the database is healthy:

```bash
docker compose ps
```

Check the API logs for connection errors:

```bash
docker compose logs api
```

### Web Service 404 Errors

If you get 404 on the home page:
- Ensure the `web/app/` folder doesn't exist (it should be deleted)
- Check that pages are in `web/src/app/`
- Restart the web service: `docker compose restart web`

### Authentication Errors

If login/register fails:
- Check API logs: `docker compose logs api`
- Verify database is running: `docker compose ps db`
- Ensure bcrypt is properly installed in the API container

## Production Considerations

Before deploying to production:

1. **Change default passwords** in `.env`
2. **Set a secure JWT secret**: Add `JWT_SECRET` to environment
3. **Update CORS origins** in `docker-compose.yml` (API service)
4. **Use production database** credentials
5. **Enable HTTPS** with a reverse proxy (nginx, Traefik, etc.)
6. **Remove port 5432 exposure** from docker-compose.yml
7. **Set NODE_ENV=production** for Next.js
8. **Configure proper logging** and monitoring

## License

[Your License Here]

## Support

For issues or questions, please open an issue on GitHub or contact the development team.
