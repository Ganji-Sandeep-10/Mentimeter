import { Server } from "socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import { pubClient, subClient } from "./lib/redis";

export function createSocketServer(server: any) {
    const io = new Server(server, {
        cors: {
            origin: "*"
        }
    });

    io.adapter(createAdapter(pubClient, subClient));

    return io;
}