import express from "express";
import http from "http";
import cors from "cors";
import bodyParser from "body-parser";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";

import { WebSocketServer } from "ws";
import { useServer } from "graphql-ws/lib/use/ws";

import { connectDB } from "./config/db.js";
import { graphqlConfig } from "./graphql/index.js";
import { getUserFromToken } from "./utils/jwt.js";


const app = express();
const httpServer = http.createServer(app);


await connectDB();

const wsServer = new WebSocketServer({
  server: httpServer,
  path: "/graphql",
});

const serverCleanup = useServer(
  {
    schema: graphqlConfig.schema,
    context: async (ctx) => {
      const token = ctx.connectionParams?.authorization || "";
      const user = getUserFromToken(token);
      return { user };
    },
  },
  wsServer
);


const apolloServer = new ApolloServer({
  ...graphqlConfig,
  plugins: [
    ApolloServerPluginDrainHttpServer({ httpServer }),
    {
      async serverWillStart() {
        return {
          async drainServer() {
            await serverCleanup.dispose();
          },
        };
      },
    },
  ],
});

await apolloServer.start();


app.use(
  "/graphql",
  cors(),
  bodyParser.json(),
  expressMiddleware(apolloServer, {
    context: async ({ req }) => {
      const token = req.headers.authorization || "";
      const user = getUserFromToken(token);
      return { user };
    },
  })
);

const PORT = process.env.PORT || 4000;

httpServer.listen(PORT, () => {
  console.log(`🚀 HTTP  Server: http://localhost:${PORT}/graphql`);
  console.log(`📡 WS Server:   ws://localhost:${PORT}/graphql`);
});