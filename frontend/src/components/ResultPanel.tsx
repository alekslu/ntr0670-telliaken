import { useState } from "react";
import type { CalculatedOrder } from "../types/order";

const WINDOW_TYPE_LABELS: Record<string, string> = {
  A: "Aken",
  TA: "Topeltaken",
};

const HINGE_SIDE_LABELS: Record<string, string> = {
  P: "Parempoolne",
  V: "Vasakpoolne",
};

interface ResultPanelProps {
  result: CalculatedOrder;
  onAddToList: (quantity: number) => void;
}

export function ResultPanel({ result, onAddToList }: ResultPanelProps) {
  const [quantity, setQuantity] = useState(1);
  return (
    <section className="card">
      <h2>Tulemus</h2>
      <dl className="result-grid">
        <dt>Akna tuup</dt>
        <dd>{WINDOW_TYPE_LABELS[result.windowType] ?? result.windowType}</dd>

        <dt>Lingi asukoht</dt>
        <dd>{HINGE_SIDE_LABELS[result.hingeSide] ?? result.hingeSide}</dd>

        <dt>Tootetyyp</dt>
        <dd>{result.productType ?? "Erimoot"}</dd>

        <dt>Laius</dt>
        <dd>{result.widthMm} mm</dd>

        <dt>Korgus</dt>
        <dd>{result.heightMm} mm</dd>

        <dt>Raami laius</dt>
        <dd>{result.frameWidthMm} mm</dd>

        <dt>Raami korgus</dt>
        <dd>{result.frameHeightMm} mm</dd>

        <dt>Klaasi laius</dt>
        <dd>{result.glassWidthMm} mm</dd>

        <dt>Klaasi korgus</dt>
        <dd>{result.glassHeightMm} mm</dd>

        <dt>Raamide arv</dt>
        <dd>{result.sashCount}</dd>

        <dt>Reegli versioon</dt>
        <dd>{result.ruleVersion}</dd>
      </dl>

      <div className="detail-table-wrapper">
        <h3>Komponendid</h3>
        <table className="detail-table">
          <thead>
            <tr>
              <th>Grupp</th>
              <th>Kood</th>
              <th>Valem</th>
              <th>Pikkus</th>
              <th>Kogus</th>
            </tr>
          </thead>
          <tbody>
            {result.detailComponents.map((detail) => (
              <tr key={`${detail.group}-${detail.code}-${detail.formula}`}>
                <td>{detail.group}</td>
                <td>{detail.code}</td>
                <td>{detail.formula}</td>
                <td>{detail.lengthMm} mm</td>
                <td>{detail.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="add-to-list">
        <label className="add-to-list-label">
          Kogus
          <input
            type="number"
            min={1}
            max={999}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            className="quantity-input"
          />
        </label>
        <button type="button" onClick={() => onAddToList(quantity)}>
          Lisa nimekirja
        </button>
      </div>
    </section>
  );
}
