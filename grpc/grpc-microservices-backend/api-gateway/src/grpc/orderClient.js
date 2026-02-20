import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const PROTO_PATH = path.join(__dirname, "../../../proto/order.proto");

const packageDef = protoLoader.loadSync(PROTO_PATH);

const orderProto = grpc.loadPackageDefinition(packageDef).order;

const client = new orderProto.OrderService("localhost:50052", grpc.credentials.createInsecure());

export function createOrder(orderData) {
    return new Promise((resolve, reject) => {
        client.CreateOrder((orderData, (err, response) => {
            if(err) reject(err);
            else resolve(response);
        }));
    });
}