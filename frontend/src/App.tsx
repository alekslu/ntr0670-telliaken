import { useEffect, useState } from "react";
import { OrderForm } from "./components/OrderForm";
import { ResultPanel } from "./components/ResultPanel";
import { fetchStandardSizes } from "./services/api";
import type { CalculatedOrder, CalculateOrderRequest, StandardSize } from "./types/order";

export default function App() {
  const [sizes, setSizes] = useState<StandardSize[]>([]);
  const [result, setResult] = useState<CalculatedOrder | null>(null);
  const [lastRequest, setLastRequest] = useState<CalculateOrderRequest | null>(null);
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
          onResult={(calculated, request) => {
            setResult(calculated);
            setLastRequest(request);
          }}
        />
      ) : (
        <p>Laen standardmootusid...</p>
      )}

      {result ? <ResultPanel result={result} /> : null}

      {lastRequest ? (
        <section className="card muted">
          <h2>Viimane sisendpayload</h2>
          <pre>{JSON.stringify(lastRequest, null, 2)}</pre>
        </section>
      ) : null}
    </main>
  );
}
