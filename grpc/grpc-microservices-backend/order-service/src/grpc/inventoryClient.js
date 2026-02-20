import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROTO_PATH = path.join(__dirname, "../../../proto/inventory.proto");

const packageDef = protoLoader.loadSync(PROTO_PATH);
const inventoryProto = grpc.loadPackageDefinition(packageDef).inventory;


const client = new inventoryProto.InventoryService("localhost:50053", grpc.credentials.createInsecure());


export function checkStock(productId, quantity) {
    return new Promise((resolve, reject) => {
        client.CheckStock({productId, quantity}, (err, response) => {
            if(err) reject(err);
            else resolve(response);
        });
    });
}


export function reserveStock(productId, quantity) {
    return new Promise((resolve, reject) => {
        client.ReserveStock({productId, quantity}, (err, response) => {
            if(err) reject(err);
            else resolve(response);
        });
    });
}