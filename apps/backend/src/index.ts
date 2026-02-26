import express from "express";
import http from "http";
import dotenv from "dotenv";
import { createSocketServer } from "./socket";

dotenv.config();

const app = express();
app.use(express.json());

const server = http.createServer(app);
const io = createSocketServer(server);

io.on("connection", (socket) => {
    console.log("Connected:", socket.id);
});

server.listen(4000, () => {
    console.log("Server running on port 4000");
});