import dotenv from "dotenv";
import { startGrpcServer } from "./grpc/userServer.js";
import { connectDB } from "./db/mongo.js";

dotenv.config();

async function startService() {
  await connectDB();
  startGrpcServer();
}

startService();