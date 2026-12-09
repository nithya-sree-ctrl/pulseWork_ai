/* // Always import with js unlike in frontend

// '/' is used since the app and server files are in same folder

import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import connectDB from "./config/db.js";
// give any port number
const PORT=process.env.PORT;

app.listen(PORT,()=>{
    //use tilt symbol to put this message when server started in the terminal and we can give this in ev=nv file also
    console.log(`server running on Port ${PORT}`)
})
    */


import dotenv from "dotenv";

dotenv.config();

import app from "./app.js"
import connectDB from "./config/db.js"
import cors from "cors";
import {createServer} from "node:http";
import {Server} from "socket.io";
import socketAuth from "./middleware/socketAuth.js";

import cookieParser from "cookie-parser";

const server = createServer(app);


const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL,
        credentials: true
    }
})

io.use(socketAuth);

io.on("connection", (socket)=>{
    console.log("User connected:",socket.id);
    socket.on("disconnect",()=>{
        console.log("User Disconnected");
    });
});

app.use(cookieParser());

import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const PORT=process.env.PORT;

async function startServer(){
    await connectDB();

    server.listen(PORT,"0.0.0.0",()=>{
        console.log(`Server running on Port ${PORT}`)
    });
}

startServer();
