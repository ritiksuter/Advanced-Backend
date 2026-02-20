import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

import { placeOrder } from "../services/order.service.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROTO_PATH = path.join(__dirname, "../../../proto/order.proto");

const packageDef = protoLoader.loadSync(PROTO_PATH);
const orderProto = grpc.loadPackageDefinition(packageDef).order;


function CreateOrder(call, callback) {
    placeOrder(call.request).then(order => callback(null, order)).catch(err => callback(err));
}

export function startGrpcServer() {
    const server = new grpc.Server();

    server.addService(orderProto.OrderService.service, {
        CreateOrder,
    });

    const PORT = process.env.GRPC_PORT || "50052";

    server.bindAsync(`0.0.0.0:${PORT}`, grpc.ServerCredentials.createInsecure(), () => {
        console.log(`Order gRPC Server running on ${PORT}`);
        server.start();
    });
}