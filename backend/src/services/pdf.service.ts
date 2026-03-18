import PDFDocument from "pdfkit";
import type { CalculatedOrder } from "../types/order.js";

export async function renderOrderPdf(order: CalculatedOrder): Promise<Buffer> {
  const chunks: Buffer[] = [];
  const doc = new PDFDocument({ margin: 50 });

  return await new Promise((resolve, reject) => {
    doc.on("data", (chunk) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    });

    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });

    doc.on("error", (error) => {
      reject(error);
    });

    doc.fontSize(20).text("Akna tellimuse kokkuvote");
    doc.moveDown();

    doc.fontSize(12);
    doc.text(`Akna tuup: ${order.windowType}`);
    doc.text(`Lingi asukoht: ${order.hingeSide}`);
    doc.text(`Mootude sisestus: ${order.measurementMode}`);
    if (order.productType) {
      doc.text(`Tootetyyp: ${order.productType}`);
    }
    doc.text(`Laius (mm): ${order.widthMm}`);
    doc.text(`Korgus (mm): ${order.heightMm}`);
    doc.text(`Raami laius (mm): ${order.frameWidthMm}`);
    doc.text(`Raami korgus (mm): ${order.frameHeightMm}`);
    doc.text(`Klaasi laius (mm): ${order.glassWidthMm}`);
    doc.text(`Klaasi korgus (mm): ${order.glassHeightMm}`);
    doc.text(`Aknaraamide arv: ${order.sashCount}`);
    doc.text(`Reegli versioon: ${order.ruleVersion}`);
    doc.moveDown();
    doc.text("Detailid:");
    order.detailComponents.forEach((detail) => {
      doc.text(
        `${detail.group} | ${detail.code} | valem ${detail.formula} | pikkus ${detail.lengthMm} mm | kogus ${detail.count}`
      );
    });

    doc.end();
  });
}
