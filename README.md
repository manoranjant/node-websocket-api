# Websocket api (Express)

Chat

# Set up

- mkdir node-websocket-api
- cd node-websocket-api
- npm init -y
- npm install ws

# Set up

Options to create a chat application

- ws package (raw for speed)
- socket.io (Feature-rich library that uses WebSockets when possible, falls back to HTTP long-polling if needed.)
- express + ws
- express + socket.io (production apps - recommended)

# Test using postman

- New → WebSocket Request (ws)
- New → Socket.io Request (socket.io)
- URL: ws://localhost:3000
- Connect → Send messages
