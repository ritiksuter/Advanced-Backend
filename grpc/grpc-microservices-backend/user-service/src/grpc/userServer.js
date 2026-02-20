import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

import { getUserById } from "../services/user.service.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROTO_PATH = path.join(__dirname, "../../../proto/user.proto");

const packageDef = protoLoader.loadSync(PROTO_PATH);
const userProto = grpc.loadPackageDefinition(packageDef).user;


function GetUser(call, callback) {
    getUserById(call.request.userId).then(user => callback(null, user)).catch(err => callback(err));
}

export function startGrpcServer() {
    const server = new grpc.Server();

    server.addService(userProto.UserService.service, {GetUser});

    const PORT = process.env.GRPC_PORT || "50051";

    server.bindAsync(`0.0.0.0:${PORT}`, grpc.ServerCredentials.createInsecure(), () => {
        console.log(`User gRPC Server running on ${PORT}`);
        server.start();
    })
}