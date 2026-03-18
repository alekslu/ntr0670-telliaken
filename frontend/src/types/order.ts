export type WindowType = "A" | "TA";
export type HingeSide = "P" | "V";
export type MeasurementMode = "standard" | "custom";
export type ProductType = "40STAND60x63" | "77STAND60x70";
export type DetailGroup = "lengi" | "raam" | "klaasiliist";
export type DetailCode = "UH" | "AH" | "VERT" | "HOR";

export interface DetailComponent {
  group: DetailGroup;
  code: DetailCode;
  formula: string;
  lengthMm: number;
  count: number;
}

export interface StandardSize {
  id: string;
  label: string;
  productType: ProductType;
  windowType: WindowType;
  hingeSide: HingeSide;
  widthMm: number;
  heightMm: number;
  orderQuantity: number;
}

export interface CalculateOrderRequest {
  windowType?: WindowType;
  hingeSide?: HingeSide;
  measurementMode: MeasurementMode;
  standardSizeId?: string;
  customWidthMm?: number;
  customHeightMm?: number;
}

export interface CalculatedOrder {
  windowType: WindowType;
  hingeSide: HingeSide;
  measurementMode: MeasurementMode;
  productType: ProductType | null;
  standardSizeLabel: string | null;
  widthMm: number;
  heightMm: number;
  frameWidthMm: number;
  frameHeightMm: number;
  glassWidthMm: number;
  glassHeightMm: number;
  sashCount: number;
  detailComponents: DetailComponent[];
  ruleVersion: string;
}
