const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// In-memory task collection modeled on TodoAppDB
let nextId = 3;
const tasks = [
    { id: 1, title: "Practice SQL joins", status: "Completed" },
    { id: 2, title: "Build REST API endpoints", status: "In Progress" }
];

// GET /api/tasks -> 200 OK (Retrieve all tasks)
app.get("/api/tasks", (req, res) => {
    res.status(200).json({ count: tasks.length, data: tasks });
});

// GET /api/tasks/:id -> 200 OK | 404 Not Found (Retrieve single task)
app.get("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((item) => item.id === id);

    if (!task) {
        return res.status(404).json({ error: `Task with ID ${id} not found.` });
    }

    res.status(200).json(task);
});

// POST /api/tasks -> 201 Created | 400 Bad Request (Create a new task)
app.post("/api/tasks", (req, res) => {
    const { title, status = "Pending" } = req.body || {};

    if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ error: "A non-empty 'title' field is required." });
    }

    const newTask = {
        id: nextId++,
        title: title.trim(),
        status
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT /api/tasks/:id -> 200 OK | 400 Bad Request | 404 Not Found (Full replacement)
app.put("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex((item) => item.id === id);

    if (index === -1) {
        return res.status(404).json({ error: `Task with ID ${id} not found.` });
    }

    const { title, status } = req.body || {};
    if (!title || !status) {
        return res.status(400).json({ error: "PUT requires both 'title' and 'status' fields." });
    }

    tasks[index] = { id, title: title.trim(), status };
    res.status(200).json(tasks[index]);
});

// PATCH /api/tasks/:id -> 200 OK | 404 Not Found (Partial update)
app.patch("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((item) => item.id === id);

    if (!task) {
        return res.status(404).json({ error: `Task with ID ${id} not found.` });
    }

    const { title, status } = req.body || {};
    if (title !== undefined) task.title = String(title).trim();
    if (status !== undefined) task.status = String(status).trim();

    res.status(200).json(task);
});

// DELETE /api/tasks/:id -> 204 No Content | 404 Not Found (Delete task)
app.delete("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex((item) => item.id === id);

    if (index === -1) {
        return res.status(404).json({ error: `Task with ID ${id} not found.` });
    }

    tasks.splice(index, 1);
    res.status(204).send();
});

// Catch-all 404 middleware (Express 5 compatible)
app.use((req, res) => {
    res.status(404).json({ error: `Cannot ${req.method} ${req.originalUrl}` });
});

app.listen(PORT, () => {
    console.log(`Express CRUD demo listening on http://localhost:${PORT}`);
});