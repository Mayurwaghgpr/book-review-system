import express from "express";
import { ApolloServer } from "apollo-server-express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import gqlSchemas from "./graphql_schema/Gqlschemas.js";
import userResolvers from "./resolvers/userResolvers.js";
import bookResolvers from "./resolvers/bookResolvers.js";
import reviewResolvers from "./resolvers/reviewResolvers.js";
import { isAuth } from "./middlewares/isAuth.js";

dotenv.config();

const app = express();

const server = new ApolloServer({
  typeDefs: gqlSchemas,
  resolvers: [userResolvers, bookResolvers, reviewResolvers],
  context: async ({ req }) => {
    const user = await isAuth(req);
    return { user };
  },
});

await server.start();
server.applyMiddleware({ app });

connectDB().then(() => {
  app.listen(process.env.PORT, () =>
    console.log(`Server started running on  port ${process.env.PORT}`)
  );
});
