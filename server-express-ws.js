const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();

// Regular Express route
app.get("/", (req, res) => {
  res.send("Express + WebSocket server running");
});

// Create ONE HTTP server
const server = http.createServer(app);

// Attach WebSocket to it
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws, req) => {
  console.log("🟢 Client connected");
  console.log("Client IP:", req.socket.remoteAddress);

  ws.on("message", (message) => {
    const text = message.toString();

    // ✅ PRINT client message
    console.log("📨 Message from client:", text);

    // (optional) echo back or broadcast
    ws.send(`Server received: ${text}`);
  });

  ws.on("close", () => {
    console.log("🔴 Client disconnected");
  });

  ws.on("error", (err) => {
    console.error("WebSocket error:", err);
  });
});

server.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
