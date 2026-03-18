import { useEffect, useState } from "react";
import { OrderForm } from "./components/OrderForm";
import { ResultPanel } from "./components/ResultPanel";
import { WindowList, type WindowListItem } from "./components/WindowList";
import { fetchStandardSizes } from "./services/api";
import type { CalculatedOrder, StandardSize } from "./types/order";

export default function App() {
  const [sizes, setSizes] = useState<StandardSize[]>([]);
  const [result, setResult] = useState<CalculatedOrder | null>(null);
  const [windowList, setWindowList] = useState<WindowListItem[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function loadSizes() {
      try {
        const loadedSizes = await fetchStandardSizes();
        setSizes(loadedSizes);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Mootude laadimine ebaonnestus");
      }
    }

    void loadSizes();
  }, []);

  function handleAddToList(qty: number) {
    if (!result) return;
    const label = result.standardSizeLabel
      ? result.standardSizeLabel
      : `${result.windowType === "A" ? "Aken" : "Topeltaken"} ${result.widthMm}×${result.heightMm} mm`;
    setWindowList((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, result, quantity: qty, label },
    ]);
  }

  function handleRemoveFromList(id: string) {
    setWindowList((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <main className="container">
      <header>
        <h1>Akna tellimise rakendus</h1>
        <p>
          Vali standardmoot tabelist voi sisesta erimoot. Rakendus arvutab valitud
          sisendite pohjal raami mootmed.
        </p>
      </header>

      {error ? <p className="error">{error}</p> : null}

      {sizes.length > 0 ? (
        <OrderForm
          sizes={sizes}
          onResult={(calculated) => {
            setResult(calculated);
          }}
        />
      ) : (
        <p>Laen standardmootusid...</p>
      )}

      {result ? <ResultPanel result={result} onAddToList={handleAddToList} /> : null}

      {windowList.length > 0 ? (
        <WindowList items={windowList} onRemove={handleRemoveFromList} />
      ) : null}
    </main>
  );
}
