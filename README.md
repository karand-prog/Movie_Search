OMDB Movie Explorer

Simple movie dashboard that wraps the public [OMDB API](https://www.omdbapi.com/) with a Spring Boot backend and a React/Vite UI. I wanted one place where I could search titles, open the full plot without leaving the page, and stash a quick favorites list while testing the API.

| Backend | Java 21 + Spring Boot (web, validation, caching) with Caffeine keeping recent searches/details warm |
| Frontend | React + TypeScript on top of Vite |
| Tooling | Maven Wrapper for the server, npm scripts for the client |

Running everything

1. Copy `env.example` to `.env` (or export the vars some other way) and drop in your OMDB key.
2. Start the backend:

   ```bash
   cd backend
   ./mvnw spring-boot:run  
   ```

3. Start the frontend in another terminal:

   ```bash
   cd frontend
   npm install
   npm run dev   
   ```

The UI expects the API at `http://localhost:4000/api`; 

Backend config

All of these live in `.env` or `application.properties`:

| Variable | Default | Purpose |
| --- | --- | --- |
| `OMDB_API_KEY` | *(none)* | Personal key from omdbapi.com |
| `PORT` | `4000` | Spring server port |
| `CACHE_TTL_SECONDS` | `900` | How long to keep cached responses |
| `CACHE_MAX_ENTRIES` | `50` | Cache size limit |
| `FRONTEND_ORIGIN` | `*` | CORS allowlist |

REST endpoints (all under `/api`):

- `GET /health`
- `GET /search?query=...&type=movie|series|episode`
- `GET /movies/{imdbID}`
- `GET /favorites`
- `POST /favorites` – body `{ imdbID, title, poster, year }`
- `DELETE /favorites/{imdbID}`
