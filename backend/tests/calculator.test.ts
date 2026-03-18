import { describe, expect, it } from "vitest";
import { calculateOrder, getStandardSizes } from "../src/services/calculator.service.js";

describe("calculateOrder", () => {
  it("returns values for a standard size", () => {
    const standardSize = getStandardSizes().find(
      (item) => item.id === "A-40STAND60x63-800x1050-V"
    );

    if (!standardSize) {
      throw new Error("Standardmoot puudub testis");
    }

    const result = calculateOrder({
      measurementMode: "standard",
      standardSizeId: standardSize.id
    });

    expect(result.widthMm).toBe(800);
    expect(result.heightMm).toBe(1050);
    expect(result.productType).toBe("40STAND60x63");
    expect(result.windowType).toBe("A");
    expect(result.hingeSide).toBe("V");
    expect(result.frameWidthMm).toBe(714);
    expect(result.glassWidthMm).toBe(614);
    expect(result.sashCount).toBe(1);
    expect(
      result.detailComponents.find((item) => item.group === "lengi" && item.code === "VERT")?.count
    ).toBe(2);
  });

  it("returns values for a custom size", () => {
    const result = calculateOrder({
      windowType: "TA",
      hingeSide: "V",
      measurementMode: "custom",
      customWidthMm: 1600,
      customHeightMm: 1400
    });

    expect(result.widthMm).toBe(1600);
    expect(result.heightMm).toBe(1400);
    expect(result.frameWidthMm).toBe(760);
    expect(result.productType).toBeNull();
    expect(result.sashCount).toBe(2);
    expect(result.detailComponents).toHaveLength(8);
  });

  it("throws for an unknown standard size", () => {
    expect(() =>
      calculateOrder({
        measurementMode: "standard",
        standardSizeId: "UNKNOWN"
      })
    ).toThrow();
  });
});
