import type { DetailComponent, StandardSize, WindowType } from "../types/order.js";

export const STANDARD_SIZES: StandardSize[] = [
  {
    id: "A-40STAND60x63-900x900-P",
    label: "A | 40STAND60x63 | 900 x 900 | P",
    productType: "40STAND60x63",
    windowType: "A",
    hingeSide: "P",
    widthMm: 900,
    heightMm: 900,
    orderQuantity: 3
  },
  {
    id: "A-40STAND60x63-800x1050-V",
    label: "A | 40STAND60x63 | 800 x 1050 | V",
    productType: "40STAND60x63",
    windowType: "A",
    hingeSide: "V",
    widthMm: 800,
    heightMm: 1050,
    orderQuantity: 20
  },
  {
    id: "TA-77STAND60x70-1250x956-P",
    label: "TA | 77STAND60x70 | 1250 x 956 | P",
    productType: "77STAND60x70",
    windowType: "TA",
    hingeSide: "P",
    widthMm: 1250,
    heightMm: 956,
    orderQuantity: 10
  },
  {
    id: "TA-77STAND60x70-1100x1729-V",
    label: "TA | 77STAND60x70 | 1100 x 1729 | V",
    productType: "77STAND60x70",
    windowType: "TA",
    hingeSide: "V",
    widthMm: 1100,
    heightMm: 1729,
    orderQuantity: 1
  },
  {
    id: "TA-77STAND60x70-1340x1050-P",
    label: "TA | 77STAND60x70 | 1340 x 1050 | P",
    productType: "77STAND60x70",
    windowType: "TA",
    hingeSide: "P",
    widthMm: 1340,
    heightMm: 1050,
    orderQuantity: 4
  },
  {
    id: "A-77STAND60x70-725x956-P",
    label: "A | 77STAND60x70 | 725 x 956 | P",
    productType: "77STAND60x70",
    windowType: "A",
    hingeSide: "P",
    widthMm: 725,
    heightMm: 956,
    orderQuantity: 10
  }
];

export const CUSTOM_SIZE_LIMITS = {
  minWidthMm: 500,
  maxWidthMm: 2400,
  minHeightMm: 500,
  maxHeightMm: 2400
} as const;

export const RULE_VERSION = "mvp-v1";

export const DETAIL_TEMPLATES: Record<WindowType, Omit<DetailComponent, "lengthMm">[]> = {
  A: [
    { group: "lengi", code: "UH", formula: "L", count: 1 },
    { group: "lengi", code: "AH", formula: "L-100", count: 1 },
    { group: "lengi", code: "VERT", formula: "K-50", count: 2 },
    { group: "raam", code: "UH", formula: "L-86", count: 1 },
    { group: "raam", code: "AH", formula: "L-86", count: 1 },
    { group: "raam", code: "VERT", formula: "K-96-96", count: 2 },
    { group: "klaasiliist", code: "HOR", formula: "L-86-100+4", count: 2 },
    { group: "klaasiliist", code: "VERT", formula: "K-96-100+4", count: 2 }
  ],
  TA: [
    { group: "lengi", code: "UH", formula: "L", count: 1 },
    { group: "lengi", code: "AH", formula: "L-100", count: 1 },
    { group: "lengi", code: "VERT", formula: "K-50", count: 2 },
    { group: "raam", code: "UH", formula: "(L-80)/2", count: 2 },
    { group: "raam", code: "AH", formula: "(L-80)/2", count: 2 },
    { group: "raam", code: "VERT", formula: "K-96-96", count: 4 },
    { group: "klaasiliist", code: "HOR", formula: "((L-80)/2)-100+4", count: 4 },
    { group: "klaasiliist", code: "VERT", formula: "K-96-100+4", count: 4 }
  ]
};
