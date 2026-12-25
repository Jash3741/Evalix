
import { useEffect, useState } from "react";

import { getHealth } from "./services/api";

import AppInfoCard from "./components/AppInfoCard";

import type {
  ConnectionStatus,
  HealthResponse,
} from "./types/health.types";

import "./App.css";

function App() {
  const [health, setHealth] =
    useState<HealthResponse | null>(null);

  const [status, setStatus] =
    useState<ConnectionStatus>("loading");

  const [error, setError] = useState<string>("");

  const [attempt, setAttempt] = useState<number>(0);

  useEffect(() => {
    const controller = new AbortController();

    async function checkHealth() {
      try {
        const result = await getHealth(controller.signal);

        if (controller.signal.aborted) return;

        setHealth(result);
        setStatus("connected");
      } catch (err: unknown) {
        if (controller.signal.aborted) return;

        const message =
          err instanceof Error
            ? err.message
            : "An unexpected error occurred";

        setError(message);
        setStatus("error");
      }
    }

    void checkHealth();

    return () => {
      controller.abort();
    };
  }, [attempt]);

  function retry() {
    setStatus("loading");
    setError("");
    setHealth(null);

    setAttempt((previous) => previous + 1);
  }

  return (
    <main className="container">
      <span className="brand">EVALIX</span>

      <h1>Smarter Technical Assessments.</h1>

      <p className="subtitle">
        AI-assisted coding assessments and technical
        interviews.
      </p>

      <section className="status-card">
        <h2>Development Environment</h2>

        <div className="status-row">
          <span>Frontend</span>
          <span className="connected">Running</span>
        </div>

        <div className="status-row">
          <span>Backend</span>
          <span className={status}>{status}</span>
        </div>

        {health && (
          <div className="health-details">
            <p>{health.message}</p>

            <p>
              Uptime: {health.data.uptime.toFixed(2)} seconds
            </p>

            <p>
              Last checked:{" "}
              {new Date(
                health.data.timestamp
              ).toLocaleString()}
            </p>
          </div>
        )}

        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}

        <button
          onClick={retry}
          disabled={status === "loading"}
        >
          {status === "loading"
            ? "Checking connection..."
            : "Check API Connection"}
        </button>
      </section>
      <AppInfoCard />
      <footer>
        Evalix · Development milestone 0.1.0
      </footer>
    </main>
  );
}

export default App;
