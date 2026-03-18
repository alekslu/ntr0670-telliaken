import cors from "cors";
import express from "express";
import { orderRouter } from "./api/routes/order.routes.js";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/order", orderRouter);
