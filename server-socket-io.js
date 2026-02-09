const { Server } = require("socket.io");

// Socket.IO creates its own HTTP server internally
const io = new Server(3000, {
  cors: { origin: "*" }, // dev only
});

console.log("🚀 Socket.IO server running on http://localhost:3000");

io.on("connection", (socket) => {
  console.log("🟢 Client connected");
  console.log("Socket ID:", socket.id);
  console.log("IP:", socket.handshake.address);

  // log all events (super useful for debugging)
  socket.onAny((event, ...args) => {
    console.log(`📡 Event received: ${event}`, args);
  });

  // specific message event
  socket.on("message", (msg) => {
    console.log("📨 Message from client:", msg);

    // echo back or broadcast
    socket.emit("message", `Server received: ${msg}`);
  });

  socket.on("disconnect", (reason) => {
    console.log("🔴 Client disconnected");
    console.log("Reason:", reason);
  });
});
