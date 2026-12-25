import express from 'express';
import { createServer } from "node:http";

import { Server } from "socket.io";
import mongoose from "mongoose";

import cors from "cors";

import { connectToSocket } from './controllers/socketManager.js';
import { isMapIterator } from 'node:util/types';

import userRoutes from "./routes/users.routes.js"

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port", (process.env.PORT || 8000));
app.use(cors());
app.use(express.json({limit: "40kb"}));
app.use(express.urlencoded({limit: "40kb", extended: true}));

app.use("/api/v1/users", userRoutes);


const start = async() => {
app.set("mongo_user")
    const connectionDb = await mongoose.connect("mongodb://uditanshu1zop_db_user:zdpPAcmgGDneHjxn@ac-orco2i8-shard-00-00.rvmysc6.mongodb.net:27017,ac-orco2i8-shard-00-01.rvmysc6.mongodb.net:27017,ac-orco2i8-shard-00-02.rvmysc6.mongodb.net:27017/?ssl=true&replicaSet=atlas-v7yayc-shard-0&authSource=admin")
    
    console.log(`Mongo Connected On DB Host: ${connectionDb.connection.host}`)
    server.listen(app.get("port"), () => {
        console.log("Listening on port 8000")
    });
}

start();