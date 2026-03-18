import { useMemo, useState } from "react";
import { calculateOrder, downloadOrderPdf } from "../services/api";
import type {
  CalculatedOrder,
  CalculateOrderRequest,
  MeasurementMode,
  StandardSize
} from "../types/order";

const WINDOW_TYPE_LABELS: Record<string, string> = {
  A: "Aken",
  TA: "Topeltaken",
};

const HINGE_SIDE_LABELS: Record<string, string> = {
  P: "Parempoolne",
  V: "Vasakpoolne",
};

interface OrderFormProps {
  sizes: StandardSize[];
  onResult: (result: CalculatedOrder) => void;
}

export function OrderForm({ sizes, onResult }: OrderFormProps) {
  const [windowType, setWindowType] = useState<"A" | "TA">("A");
  const [hingeSide, setHingeSide] = useState<"P" | "V">("P");
  const [measurementMode, setMeasurementMode] = useState<MeasurementMode>("standard");
  const [standardSizeId, setStandardSizeId] = useState<string>(sizes[0]?.id ?? "");
  const [customWidthMm, setCustomWidthMm] = useState<string>("1200");
  const [customHeightMm, setCustomHeightMm] = useState<string>("1400");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const payload = useMemo<CalculateOrderRequest>(() => {
    if (measurementMode === "standard") {
      return {
        measurementMode,
        standardSizeId
      };
    }

    return {
      windowType,
      hingeSide,
      measurementMode,
      customWidthMm: Number(customWidthMm),
      customHeightMm: Number(customHeightMm)
    };
  }, [
    customHeightMm,
    customWidthMm,
    hingeSide,
    measurementMode,
    standardSizeId,
    windowType
  ]);

  const selectedStandardSize = sizes.find((size) => size.id === standardSizeId) ?? null;

  async function handleCalculate() {
    try {
      setError("");
      setIsLoading(true);
      const result = await calculateOrder(payload);
      onResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Arvutamine ebaonnestus");
    } finally {
      setIsLoading(false);
    }
  }

  async function handlePdf() {
    try {
      setError("");
      setIsLoading(true);
      const fileBlob = await downloadOrderPdf(payload);
      const url = URL.createObjectURL(fileBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "akna-tellimus.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "PDF loomine ebaonnestus");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="card">
      <h2>Sisend</h2>

      <div className="field-grid">
        <label>
          Mootude reziim
          <select
            value={measurementMode}
            onChange={(event) => setMeasurementMode(event.target.value as MeasurementMode)}
          >
            <option value="standard">Standardmoot</option>
            <option value="custom">Erimoot</option>
          </select>
        </label>

        {measurementMode === "standard" ? (
          <>
            <label>
              Standardmoot
              <select
                value={standardSizeId}
                onChange={(event) => setStandardSizeId(event.target.value)}
              >
                {sizes.map((size) => (
                  <option key={size.id} value={size.id}>
                    {size.label}
                  </option>
                ))}
              </select>
            </label>

            {selectedStandardSize ? (
              <div className="standard-meta">
                <strong>Tootetyyp:</strong> {selectedStandardSize.productType}
                <br />
                <strong>Akna tuup:</strong> {WINDOW_TYPE_LABELS[selectedStandardSize.windowType] ?? selectedStandardSize.windowType}
                <br />
                <strong>Link:</strong> {HINGE_SIDE_LABELS[selectedStandardSize.hingeSide] ?? selectedStandardSize.hingeSide}
                <br />
                <strong>Tyyptellimuse tk:</strong> {selectedStandardSize.orderQuantity}
              </div>
            ) : null}
          </>
        ) : (
          <>
            <label>
              Akna tuup
              <select value={windowType} onChange={(event) => setWindowType(event.target.value as "A" | "TA")}>
                <option value="A">Aken</option>
                <option value="TA">Topeltaken</option>
              </select>
            </label>

            <label>
              Lingi asukoht
              <select value={hingeSide} onChange={(event) => setHingeSide(event.target.value as "P" | "V")}>
                <option value="P">Parempoolne</option>
                <option value="V">Vasakpoolne</option>
              </select>
            </label>

            <label>
              Erilaius (mm)
              <input
                type="number"
                min={500}
                max={2400}
                value={customWidthMm}
                onChange={(event) => setCustomWidthMm(event.target.value)}
              />
            </label>

            <label>
              Erikorgus (mm)
              <input
                type="number"
                min={500}
                max={2400}
                value={customHeightMm}
                onChange={(event) => setCustomHeightMm(event.target.value)}
              />
            </label>
          </>
        )}
      </div>

      {error ? <p className="error">{error}</p> : null}

      <div className="actions">
        <button disabled={isLoading} onClick={handleCalculate} type="button">
          Arvuta
        </button>
        <button disabled={isLoading} onClick={handlePdf} type="button" className="secondary">
          Laadi PDF
        </button>
      </div>
    </section>
  );
}
