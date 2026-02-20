import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const PROTO_PATH = path.join(__dirname, "../../../proto/user.proto");


const packageDef = protoLoader.loadSync(PROTO_PATH);
const userProto = grpc.loadPackageDefinition(packageDef).user;


const client = new userProto.UserService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

export function getUserById(userId) {
  return new Promise((resolve, reject) => {
    client.GetUser({ userId }, (err, response) => {
      if (err) reject(err);
      else resolve(response);
    });
  });
}