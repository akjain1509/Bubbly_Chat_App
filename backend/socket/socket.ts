import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { Server as SocketIOServer, Socket } from "socket.io";
import { registerUserEvents } from "./userEvent";

dotenv.config();

export function initializeSocket(server: any): SocketIOServer {
  const io = new SocketIOServer(server, {
    cors: {
      origin: "*", //allow all origins
    },
  }); // socket io server instance

  //authenticate middleware
  io.use((socket: Socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error("Authentication Error: no token provided"));
    }

    jwt.verify(
      token,
      process.env.JWT_SECRET as string,
      (err: any, decoded: any) => {
        if (err) {
          return next(new Error("Authentication Error: invalid token "));
        }

        //attach user data to socket
        let userData = decoded.user;
        socket.data = userData;
        socket.data.userId = userData.id;
        next();
      }
    );
  });

  //when socket connect, register event
  io.on("connect", async (socket: Socket) => {
    const userId = socket.data.userId;
    console.log(`User connect: ${userId}, username: ${socket.data.name}`);

    registerUserEvents(io, socket);
    //register event
    socket.on("disconnect", () => {
      //user logout
      console.log(`user disconnected: ${userId}`);
    });
  });

  return io;
}
