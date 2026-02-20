import dotenv from "dotenv";
import { startGrpcServer } from "./grpc/inventoryServer.js";
import { connectDB } from "./db/mongo.js";

dotenv.config();

async function startServer() {
    await connectDB();;
    startGrpcServer();
}

startServer();