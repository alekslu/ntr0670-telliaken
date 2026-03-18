import type {
  CalculatedOrder,
  CalculateOrderRequest,
  StandardSize
} from "../types/order";

const API_BASE_URL = "http://localhost:4000/api";

export async function fetchStandardSizes(): Promise<StandardSize[]> {
  const response = await fetch(`${API_BASE_URL}/order/standard-sizes`);
  if (!response.ok) {
    throw new Error("Standardmootude laadimine ebaonnestus");
  }

  const payload = (await response.json()) as { items: StandardSize[] };
  return payload.items;
}

export async function calculateOrder(payload: CalculateOrderRequest): Promise<CalculatedOrder> {
  const response = await fetch(`${API_BASE_URL}/order/calculate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorBody = (await response.json()) as { message?: string };
    throw new Error(errorBody.message ?? "Arvutamine ebaonnestus");
  }

  return (await response.json()) as CalculatedOrder;
}

export async function downloadOrderPdf(payload: CalculateOrderRequest): Promise<Blob> {
  const response = await fetch(`${API_BASE_URL}/order/pdf`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorBody = (await response.json()) as { message?: string };
    throw new Error(errorBody.message ?? "PDF loomine ebaonnestus");
  }

  return await response.blob();
}
