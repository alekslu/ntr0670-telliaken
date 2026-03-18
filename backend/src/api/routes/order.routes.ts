import { Router } from "express";
import {
  calculateOrderController,
  createPdfController,
  getSizesController
} from "../controllers/order.controller.js";

export const orderRouter = Router();

orderRouter.get("/standard-sizes", getSizesController);
orderRouter.post("/calculate", calculateOrderController);
orderRouter.post("/pdf", createPdfController);
