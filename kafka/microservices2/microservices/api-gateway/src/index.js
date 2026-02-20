import express from "express";
import proxy from "./proxy.js";

const app = express();
app.use(express.json());

app.use("/users", proxy("http://localhost:3001"));
app.use("/orders", proxy("http://localhost:3002"));

app.get("/health", (req, res) => {
  res.json({ status: "API Gateway is healthy" });
});


const PORT = 3000;

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});