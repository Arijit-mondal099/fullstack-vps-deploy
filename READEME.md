# VPS Deployment

A minimal full-stack application with a React client and an Express API. The client
checks the API health endpoint and displays whether the server is available.

## Stack

- **Client:** React 19 and Vite
- **API:** Node.js and Express 5
- **Cross-origin requests:** CORS

## Requirements

- Node.js 22 or later
- npm

## Run locally

Install dependencies and start the API:

```sh
cd server
npm install
npm run dev
```

The API listens on `http://localhost:4000` by default. In a separate terminal,
install the client dependencies and start Vite:

```sh
cd client
npm install
npm run dev
```

Open the client URL printed by Vite (by default, `http://localhost:5173`). The
client checks `http://localhost:4000/api/health` when it loads.

To run the API without watch mode, use `npm start` from the `server` directory.

## API

| Method | Path | Response |
| --- | --- | --- |
| `GET` | `/` | `{ "message": "Server is running" }` |
| `GET` | `/api/health` | `{ "status": "ok" }` |

## Configuration

The API accepts these environment variables:

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `4000` | Port the API listens on |
| `ORIGIN` | `http://localhost:5173,http://localhost:3000` | Comma-separated CORS origins allowed to access the API |

The development script loads values from `server/.env` when that file exists.
Avoid committing secrets or machine-specific environment files.

## Docker

Dockerfiles and a `docker-compose.yml` are present, but the client container is
not yet configured to start a web server: its Dockerfile has no start command,
and Compose maps host port `5173` to container port `3000` while the Dockerfile
exposes `5173`. Run the app locally using the instructions above until the
client container startup and port mapping are configured.