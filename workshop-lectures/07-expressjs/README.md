# Module 07: Node.js & Express.js Backend Fundamentals

Hands-on backend practice files and reference notes covering native Node.js HTTP servers, Express.js setup, routing, HTTP methods, and HTTP status codes.

---

## 1. Practice Files

| # | File | Run Command | Concepts Demonstrated |
| :--- | :--- | :--- | :--- |
| 1 | [`01-node-http-server.mjs`](./01-node-http-server.mjs) | `npm run start:http` | Built-in `node:http` ES module, `createServer()`, manual URL/method branching, `res.writeHead()`, and plain-text / JSON responses. |
| 2 | [`02-express-basic-app.js`](./02-express-basic-app.js) | `npm run start:basic` | Express 5 setup, `app.get()` routes, route parameters (`/users/:name`), JSON health endpoint, and fallback `404` middleware. |
| 3 | [`03-express-http-methods-status.js`](./03-express-http-methods-status.js) | `npm run start:crud` | `express.json()` middleware and RESTful CRUD endpoints (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) with standard HTTP status codes on `/api/tasks`. |

---

## 2. Core Backend Concepts

### Native `node:http` vs. Express.js
- **Native `node:http`:** Lightweight and built into Node.js, but requires manual parsing of URLs, HTTP methods, request bodies, headers, and status codes.
- **Express.js:** A minimal web framework over Node.js that streamlines routing (`app.get`, `app.post`, etc.), middleware (`express.json()`), URL parameters (`req.params`), and response helpers (`res.status().json()`).

### HTTP Methods Practiced

| Method | Purpose | Example Endpoint | Typical Status Code |
| :--- | :--- | :--- | :---: |
| `GET` | Retrieve a collection or single resource | `GET /api/tasks` | `200 OK` |
| `POST` | Create a new resource | `POST /api/tasks` | `201 Created` |
| `PUT` | Replace an existing resource completely | `PUT /api/tasks/1` | `200 OK` |
| `PATCH` | Partially update specific fields of a resource | `PATCH /api/tasks/1` | `200 OK` |
| `DELETE` | Remove an existing resource | `DELETE /api/tasks/1` | `204 No Content` |

### Common HTTP Status Code Categories

| Range | Category | Common Codes Used |
| :--- | :--- | :--- |
| **2xx** | Success | `200 OK`, `201 Created`, `204 No Content` |
| **3xx** | Redirection | `301 Moved Permanently`, `302 Found`, `304 Not Modified` |
| **4xx** | Client Error | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found` |
| **5xx** | Server Error | `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable` |

---

## 3. Setup & Testing

Install dependencies inside this directory (note: `node_modules/` is excluded via `.gitignore`):

```bash
npm install
```

Start the Express REST server:
```bash
npm run start:crud
```

Test endpoints in a second terminal:
```bash
# List tasks (200 OK)
curl -i http://localhost:3000/api/tasks

# Create a task (201 Created)
curl -i -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d "{\"title\":\"Deploy To-Do App on EC2\"}"

# Partially update task status (200 OK)
curl -i -X PATCH http://localhost:3000/api/tasks/3 -H "Content-Type: application/json" -d "{\"status\":\"Completed\"}"

# Delete a task (204 No Content)
curl -i -X DELETE http://localhost:3000/api/tasks/3
```

---

## 4. Output Screenshots
- ![Express Basic Server Response](./assets/screenshots/02-express-basic.png)
- ![Express HTTP Methods & Status Codes Test](./assets/screenshots/03-express-crud-api.png)