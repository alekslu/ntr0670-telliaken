import type { Request, Response } from "express";
import { ZodError } from "zod";
import {
  calculateOrder,
  getStandardSizes
} from "../../services/calculator.service.js";
import { renderOrderPdf } from "../../services/pdf.service.js";

export function getSizesController(_req: Request, res: Response) {
  res.json({ items: getStandardSizes() });
}

export function calculateOrderController(req: Request, res: Response) {
  try {
    const result = calculateOrder(req.body);
    res.json(result);
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({
        message: "Valideerimine ebaonnestus",
        issues: error.issues
      });
      return;
    }

    res.status(400).json({
      message: error instanceof Error ? error.message : "Tundmatu viga"
    });
  }
}

export async function createPdfController(req: Request, res: Response) {
  try {
    const order = calculateOrder(req.body);
    const pdf = await renderOrderPdf(order);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=akna-tellimus.pdf");
    res.send(pdf);
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({
        message: "Valideerimine ebaonnestus",
        issues: error.issues
      });
      return;
    }

    res.status(400).json({
      message: error instanceof Error ? error.message : "Tundmatu viga"
    });
  }
}
