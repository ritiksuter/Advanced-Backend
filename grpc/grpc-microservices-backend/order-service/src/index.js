import dotenv from "dotenv";
import { connectDB } from "./db/mongo.js";
import { startGrpcServer } from "./grpc/orderServer.js";

dotenv.config();

async function startService() {
  await connectDB();
  startGrpcServer();
}

startService();
