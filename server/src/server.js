import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { initSockets } from './sockets/index.js';

const port = process.env.PORT || 4000;
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CORS_ORIGIN, credentials: true }
});
initSockets(io);
server.listen(port, () => console.log(`API listening on ${port}`));
