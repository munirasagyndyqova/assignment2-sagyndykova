# Assignment 2 — Songs API (Express 5)

- **Full name:** Munira Sagyndykova
- **Group:** SE-2536
- **Last digit of student ID:** 7
- **Variant:** 7 — Songs (`/api/songs`)

A JSON REST API rebuilt from Assignment 1 using Express 5 and an MVC-style structure. Data is stored in `data/songs.json`.

## Install and run

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm start
npm run dev
```

The server runs at `http://localhost:3000` by default. Set `PORT` to use another port.

## Endpoints

Song fields: `title`, `artist`, `genre` (non-empty strings), `durationSec` (positive integer). The server generates `id`, `createdAt` and `updatedAt`.

| Method | Path | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/api/songs` | List songs; optional exact, case-insensitive `?artist=` filter |
| GET | `/api/songs/:id` | Get one song |
| POST | `/api/songs` | Create a song; returns 201 and `Location` |
| PUT | `/api/songs/:id` | Replace all song fields |
| PATCH | `/api/songs/:id` | Update supplied song fields |
| DELETE | `/api/songs/:id` | Delete a song; returns 204 |

Known paths with unsupported methods return 405 and an `Allow` header. Unknown paths return JSON 404.

## Architecture

Every request first passes through the request ID middleware, which creates a UUID and adds it to the `X-Request-Id` response header. The logger then records the request method, URL, status, duration and shortened request ID; `express.json()` parses incoming JSON bodies. The router maps the URL and HTTP method to validation middleware and a controller. The controller reads request data and calls the model, while the model handles validation rules and asynchronous access to `data/songs.json`. Unknown paths go to the 404 middleware, and errors are handled by the centralized error handler registered last.

## What Express replaced from Assignment 1

1. Express routing replaces the manual URL parsing and route resolution in `src/router.js`.
2. `express.json()` replaces manually reading and parsing the request stream in `utils.js`.
3. Express request and response helpers (`req.params`, `req.query`, `req.body`, `res.status()`, `res.json()`, `res.set()`) replace much of the manual HTTP handling and `writeHead()` / `end()` code.
4. Express middleware replaces the manually embedded request logging and error-handling flow in `server.js`.

## Testing

Import `postman/assignment2.postman_collection.json` into Postman. It includes the API endpoints and the required error scenarios.

## AI usage statement

AI assistance was used to help understand the assignment requirements, organize the Express MVC structure, and review implementation details. The student should run, test and be able to explain the submitted code independently.
