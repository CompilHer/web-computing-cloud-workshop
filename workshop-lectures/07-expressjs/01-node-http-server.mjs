import { createServer } from "node:http";

const HOST = "127.0.0.1";
const PORT = process.env.PORT || 3000;

const server = createServer((req, res) => {
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Hello World from Node.js native HTTP server!\n");
        return;
    }

    if (req.method === "GET" && req.url === "/about") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ runtime: "Node.js", module: "node:http", status: "OK" }));
        return;
    }

    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found\n");
});

server.listen(PORT, HOST, () => {
    console.log(`Native HTTP server listening on http://${HOST}:${PORT}`);
});