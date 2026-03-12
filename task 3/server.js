
const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const path = require("path");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

let documentText = "";

app.use(express.static(path.join(__dirname, "public")));

wss.on("connection", (ws) => {
    console.log("User connected");

    // Send current document to new user
    ws.send(JSON.stringify({ type: "init", content: documentText }));

    ws.on("message", (message) => {
        const data = JSON.parse(message);

        if (data.type === "edit") {
            documentText = data.content;

            // Broadcast to all users
            wss.clients.forEach(client => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify({
                        type: "update",
                        content: documentText
                    }));
                }
            });
        }
    });

    ws.on("close", () => {
        console.log("User disconnected");
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT);
});
