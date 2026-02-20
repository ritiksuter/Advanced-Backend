import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log(__dirname);

const PROTO_PATH = path.join(__dirname, "../../../proto/user.proto");
console.log(PROTO_PATH);

const packageDef = protoLoader.loadSync(PROTO_PATH);
console.log(packageDef);

const userProto = grpc.loadPackageDefinition(packageDef).user;
console.log(userProto);

const client = new userProto.UserService("localhost:50051", grpc.credentials.createInsecure());
console.log(client);


export function getUserById(userId) {
    return new Promise((resolve, reject) => {
        client.GetUser({userId}, (err, response) => {
            if(err) reject(err);
            else resolve(response);
        })
    });
}