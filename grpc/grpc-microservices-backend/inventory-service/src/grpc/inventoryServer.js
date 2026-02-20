import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

import { checkStock, reserveStock } from "../services/inventory.service.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROTO_PATH = path.join(__dirname, "../../../proto/inventory.proto");

const packageDef = protoLoader.loadSync(PROTO_PATH);
const inventoryProto = grpc.loadPackageDefinition(packageDef).inventory;


function CheckStock(call, callback) {
    checkStock(call.request.productId, call.request.quantity).then(inv => callback(null, inv)).catch(err => callback(err));
}

function ReserveStock(call, callback) {
    reserveStock(call.request.productId, call.request.quantity).then(inv => callback(null, inv)).catch(err => callback(err));
}

export function startGrpcServer() {
    const server = new grpc.Server();

    server.addService(inventoryProto.InventoryService.service, {
        CheckStock,
        ReserveStock,
    });

    const PORT = process.env.GRPC_PORT || "50053";

    server.bindSync(`0.0.0.0:${PORT}`, grpc.ServerCredentials.createInsecure(), () => {
        console.log(`Inventory gRPC Server running on ${PORT}`);
        server.start();
    });
}