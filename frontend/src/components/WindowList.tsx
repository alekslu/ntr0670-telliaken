import type { CalculatedOrder } from "../types/order";

export interface WindowListItem {
  id: string;
  result: CalculatedOrder;
  quantity: number;
  label: string;
}

interface AggregatedComponent {
  group: string;
  code: string;
  lengthMm: number;
  totalCount: number;
}

function aggregateComponents(items: WindowListItem[]): AggregatedComponent[] {
  const map = new Map<string, AggregatedComponent>();
  for (const item of items) {
    for (const comp of item.result.detailComponents) {
      const key = `${comp.group}|${comp.code}|${comp.lengthMm}`;
      const existing = map.get(key);
      if (existing) {
        existing.totalCount += comp.count * item.quantity;
      } else {
        map.set(key, {
          group: comp.group,
          code: comp.code,
          lengthMm: comp.lengthMm,
          totalCount: comp.count * item.quantity,
        });
      }
    }
  }
  const groupOrder = ["lengi", "raam", "klaasiliist"];
  return Array.from(map.values()).sort((a, b) => {
    const ga = groupOrder.indexOf(a.group);
    const gb = groupOrder.indexOf(b.group);
    if (ga !== gb) return ga - gb;
    if (a.code !== b.code) return a.code.localeCompare(b.code);
    return a.lengthMm - b.lengthMm;
  });
}

const WINDOW_TYPE_LABELS: Record<string, string> = {
  A: "Aken",
  TA: "Topeltaken",
};

const HINGE_SIDE_LABELS: Record<string, string> = {
  P: "Parempoolne",
  V: "Vasakpoolne",
};

interface WindowListProps {
  items: WindowListItem[];
  onRemove: (id: string) => void;
}

export function WindowList({ items, onRemove }: WindowListProps) {
  const aggregated = aggregateComponents(items);
  const totalWindows = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="card">
      <h2>Akende nimekiri ({totalWindows} tk kokku)</h2>

      {items.map((item, index) => (
        <div key={item.id} className="window-list-item">
          <div className="window-list-item-header">
            <span className="window-list-item-label">
              {index + 1}. {item.label}
            </span>
            <span className="window-list-item-meta">
              {WINDOW_TYPE_LABELS[item.result.windowType] ?? item.result.windowType}
              {" · "}
              {HINGE_SIDE_LABELS[item.result.hingeSide] ?? item.result.hingeSide}
              {" · "}
              {item.result.widthMm}×{item.result.heightMm} mm
              {" · "}
              <strong>{item.quantity} tk</strong>
            </span>
            <button
              type="button"
              className="btn-remove"
              onClick={() => onRemove(item.id)}
              aria-label="Eemalda"
            >
              ×
            </button>
          </div>

          <table className="detail-table">
            <thead>
              <tr>
                <th>Grupp</th>
                <th>Kood</th>
                <th>Pikkus</th>
                <th>Kogus / aken</th>
                <th>Kokku ({item.quantity} tk)</th>
              </tr>
            </thead>
            <tbody>
              {item.result.detailComponents.map((comp) => (
                <tr key={`${comp.group}-${comp.code}-${comp.lengthMm}`}>
                  <td>{comp.group}</td>
                  <td>{comp.code}</td>
                  <td>{comp.lengthMm} mm</td>
                  <td>{comp.count}</td>
                  <td>
                    <strong>{comp.count * item.quantity}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      <div className="window-list-aggregate">
        <h3>Kõik komponendid kokku</h3>
        <table className="detail-table">
          <thead>
            <tr>
              <th>Grupp</th>
              <th>Kood</th>
              <th>Pikkus</th>
              <th>Kogus kokku</th>
            </tr>
          </thead>
          <tbody>
            {aggregated.map((comp) => (
              <tr key={`${comp.group}-${comp.code}-${comp.lengthMm}`}>
                <td>{comp.group}</td>
                <td>{comp.code}</td>
                <td>{comp.lengthMm} mm</td>
                <td>
                  <strong>{comp.totalCount}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
