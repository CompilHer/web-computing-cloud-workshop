const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.status(200).send("<h1>Hello World from Express.js!</h1>");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        framework: "Express.js",
        timestamp: new Date().toISOString()
    });
});

app.get("/users/:name", (req, res) => {
    const { name } = req.params;
    res.status(200).send(`<h2>Welcome, ${name}!</h2>`);
});

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Express basic server listening on http://localhost:${PORT}`);
});