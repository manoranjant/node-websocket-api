const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 3000 });

console.log("WebSocket server running on ws://localhost:3000");

wss.on("connection", (ws) => {
  console.log("New user connected");

  ws.on("message", (message) => {
    console.log("Received:", message.toString());

    // Broadcast message to everyone
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on("close", () => {
    console.log("User disconnected");
  });
});
