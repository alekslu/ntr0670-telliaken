import { z } from "zod";
import {
  CUSTOM_SIZE_LIMITS,
  DETAIL_TEMPLATES,
  RULE_VERSION,
  STANDARD_SIZES
} from "../config/size-options.js";
import type {
  CalculateOrderRequest,
  CalculatedOrder,
  DetailComponent,
  StandardSize,
  WindowType
} from "../types/order.js";

const requestSchema = z
  .object({
    windowType: z.enum(["A", "TA"]).optional(),
    hingeSide: z.enum(["P", "V"]).optional(),
    measurementMode: z.enum(["standard", "custom"]),
    standardSizeId: z.string().optional(),
    customWidthMm: z.number().int().positive().optional(),
    customHeightMm: z.number().int().positive().optional()
  })
  .superRefine((value: CalculateOrderRequest, ctx: z.RefinementCtx) => {
    if (value.measurementMode === "standard" && !value.standardSizeId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "standardSizeId on kohustuslik standardmoodis"
      });
    }

    if (value.measurementMode === "custom") {
      if (!value.windowType || !value.hingeSide) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "windowType ja hingeSide on kohustuslikud erimoodus"
        });
      }

      if (!value.customWidthMm || !value.customHeightMm) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "customWidthMm ja customHeightMm on kohustuslikud erimoodus"
        });
      }
    }
  });

function evaluateFormula(formula: string, widthMm: number, heightMm: number): number {
  const expression = formula.replace(/L/g, String(widthMm)).replace(/K/g, String(heightMm));
  const result = Function(`return ${expression};`)();
  return Math.round(Number(result));
}

function getStandardSizeById(standardSizeId: string): StandardSize {
  const size = STANDARD_SIZES.find((item) => item.id === standardSizeId);
  if (!size) {
    throw new Error("Valitud standardmoot ei eksisteeri");
  }

  return size;
}

function resolveDimensions(input: CalculateOrderRequest): { widthMm: number; heightMm: number } {
  if (input.measurementMode === "standard") {
    const size = getStandardSizeById(input.standardSizeId ?? "");
    return { widthMm: size.widthMm, heightMm: size.heightMm };
  }

  const widthMm = input.customWidthMm ?? 0;
  const heightMm = input.customHeightMm ?? 0;

  if (
    widthMm < CUSTOM_SIZE_LIMITS.minWidthMm ||
    widthMm > CUSTOM_SIZE_LIMITS.maxWidthMm ||
    heightMm < CUSTOM_SIZE_LIMITS.minHeightMm ||
    heightMm > CUSTOM_SIZE_LIMITS.maxHeightMm
  ) {
    throw new Error("Erimoot on lubatud vahemikust valjas");
  }

  return { widthMm, heightMm };
}

function getFrameData(windowType: WindowType, widthMm: number, heightMm: number) {
  if (windowType === "TA") {
    return {
      frameWidthMm: evaluateFormula("(L-80)/2", widthMm, heightMm),
      frameHeightMm: evaluateFormula("K-96", widthMm, heightMm),
      glassWidthMm: evaluateFormula("((L-80)/2)-100", widthMm, heightMm),
      glassHeightMm: evaluateFormula("K-96-100", widthMm, heightMm),
      sashCount: 2
    };
  }

  return {
    frameWidthMm: evaluateFormula("L-86", widthMm, heightMm),
    frameHeightMm: evaluateFormula("K-96", widthMm, heightMm),
    glassWidthMm: evaluateFormula("L-86-100", widthMm, heightMm),
    glassHeightMm: evaluateFormula("K-96-100", widthMm, heightMm),
    sashCount: 1
  };
}

function buildDetailComponents(windowType: WindowType, widthMm: number, heightMm: number): DetailComponent[] {
  return DETAIL_TEMPLATES[windowType].map((detail) => ({
    ...detail,
    lengthMm: evaluateFormula(detail.formula, widthMm, heightMm)
  }));
}

export function calculateOrder(rawInput: unknown): CalculatedOrder {
  const input = requestSchema.parse(rawInput);
  const standardSize =
    input.measurementMode === "standard" ? getStandardSizeById(input.standardSizeId ?? "") : null;
  const { widthMm, heightMm } = resolveDimensions(input);
  const windowType = standardSize?.windowType ?? input.windowType ?? "A";
  const hingeSide = standardSize?.hingeSide ?? input.hingeSide ?? "P";
  const frameData = getFrameData(windowType, widthMm, heightMm);

  return {
    windowType,
    hingeSide,
    measurementMode: input.measurementMode,
    productType: standardSize?.productType ?? null,
    standardSizeLabel: standardSize?.label ?? null,
    widthMm,
    heightMm,
    frameWidthMm: frameData.frameWidthMm,
    frameHeightMm: frameData.frameHeightMm,
    glassWidthMm: frameData.glassWidthMm,
    glassHeightMm: frameData.glassHeightMm,
    sashCount: frameData.sashCount,
    detailComponents: buildDetailComponents(windowType, widthMm, heightMm),
    ruleVersion: RULE_VERSION
  };
}

export function getStandardSizes() {
  return STANDARD_SIZES;
}
