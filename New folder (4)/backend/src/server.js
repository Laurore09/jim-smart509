const app = express();
app.use(express.json());

// CORS
app.use(cors({
  origin: '*', // change to your domain in production
  methods: ['GET','POST','PUT','DELETE'],
  allowedHeaders: ['Content-Type','Authorization']
}));

// Rate limiting (100 requests per 15 minutes)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

import rateLimit from "express-rate-limit";
import cors from "cors";
import express from "express";
require('dotenv').config();
const http = require('http');
const app = require('./app');
const server = http.createServer(app);
const { Server } = require('socket.io');

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', methods: ['GET','POST'] }
});

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
  socket.on('join', (room) => socket.join(room));
  socket.on('message', (msg) => {
    io.to(msg.room).emit('message', msg);
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));


// ---- Static Frontend (served by Express) ----
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendDir = path.join(__dirname, "../../frontend/dist");
app.use(express.static(frontendDir));
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendDir, "index.html"));
});
// ---- End static frontend ----


// ---- Health Check ----
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});
// ---- End Health Check ----
