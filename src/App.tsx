import { useCallback, useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";

type CaptureState = "idle" | "running" | "busy";

export default function App() {
  const [version, setVersion] = useState<string>("…");
  const [capture, setCapture] = useState<CaptureState>("idle");
  const [error, setError] = useState<string | null>(null);

  // 启动时拉取后端版本号
  useEffect(() => {
    invoke<string>("app_version")
      .then(setVersion)
      .catch((e) => setError(String(e)));
  }, []);

  const onStart = useCallback(async () => {
    setError(null);
    setCapture("busy");
    try {
      // 调用 Rust 侧 start_capture command，内部走 ai-pocket-core 占位 API
      await invoke("start_capture");
      setCapture("running");
    } catch (e) {
      setError(String(e));
      setCapture("idle");
    }
  }, []);

  const onStop = useCallback(async () => {
    setError(null);
    setCapture("busy");
    try {
      await invoke("stop_capture");
      setCapture("idle");
    } catch (e) {
      setError(String(e));
      setCapture("running");
    }
  }, []);

  const running = capture === "running";
  const busy = capture === "busy";

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">AI Pocket</h1>
        <span className="app__version">v{version}</span>
      </header>

      <section className="app__panel">
        <div className="app__status" data-state={capture}>
          <span className="app__status-dot" />
          <span className="app__status-text">
            {running ? "Capturing" : busy ? "Working…" : "Idle"}
          </span>
        </div>

        <button
          type="button"
          className="app__button"
          data-variant={running ? "stop" : "start"}
          disabled={busy}
          onClick={running ? onStop : onStart}
        >
          {running ? "Stop capture" : "Start capture"}
        </button>

        {error && <p className="app__error">{error}</p>}
      </section>

      <footer className="app__footer">
        <p>Screen capture &amp; casting sender · H.264</p>
      </footer>
    </main>
  );
}
