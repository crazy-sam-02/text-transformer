import React from "react";
import { useState } from "react";
function App() {
  const [mode, setMode] = useState("summarize");
  const [text, setText] = useState("");
  const [tone, setTone] = useState("");
  const [target, setTarget] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const modes = [
    { label: "Summarize", key: "summarize", value: "summarize" },
    { label: "Rewrite", key: "rewrite", value: "rewrite" },
    { label: "Translate", key: "translate", value: "translate" },
  ];

  function LoadSample() {
    setText(
      "this is new mern stack project integrated with ai feature to build my skill on new techincal stack and gain knowlegde ",
    );
  }

  async function copyOutput() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
  }

  async function transform() {
    if (!text.trim()) {
      setOutput("Please enter some text first!");
      return;
    }

    setLoading(true);
    setOutput("Generating...");

    try {
      const response = await fetch(
        "http://localhost:8000/api/v1/send-message",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            input: text,
            mode: mode,
            target: target || "English",
            tone: tone || "simple",
          }),
        },
      );

      const data = await response.json();

      if (data.success) {
        setOutput(data.output);
      } else {
        setOutput("Error: " + data.message);
      }
    } catch (error) {
      setOutput("Failed to connect to server. Make sure backend is running.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  function clearSample() {
    setText("");
  }
  return (
    <div className="w-full h-screen bg-black text-white">
      <div className="flex flex-col items-center justify-center">
        <div className="mt-24">
          <h1 className="font-extrabold text-2xl">TEXT TRANSFORMER</h1>
          <p className="text-s">You Can Summerize, rewrite, translate Text .</p>
        </div>
        <div className="bg-zinc-900/40 mt-10 w-[900px] h-[600px] rounded-2xl">
          <div className="flex ">
            <div className="flex gap-2 m-4">
              {modes.map((modeOption) => (
                <button
                  key={modeOption.key}
                  value={modeOption.key}
                  onClick={() => setMode(modeOption.key)}
                  className={[
                    "rounded-full px-4 py-2 text-sm font-medium transition active:scale-95 ",
                    mode === modeOption.key
                      ? "bg-cyan-400 text-black active:bg-cyan-500"
                      : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700 active:bg-zinc-800",
                  ].join(" ")}
                >
                  {modeOption.label}
                </button>
              ))}
            </div>

            <div className="ml-auto flex items-center gap-2 me-4">
              <button
                onClick={LoadSample}
                className="rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-800"
              >
                Load sample
              </button>
              <button
                onClick={clearSample}
                className="rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-800"
              >
                Clear
              </button>
            </div>
          </div>
          <div className=" grid gap-4 md:grid-cols-2 m-4">
            {/* Left: Input */}
            <div className="space-y-3">
              <label className="text-sm text-zinc-300">Input</label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your text here…"
                className="h-64 w-full resize-none rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-100 outline-none focus:border-zinc-500"
              />

              {/* Tone dropdown (for Rewrite mode) */}
              {mode === "rewrite" && (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-zinc-300">Tone</span>
                  <select
                    onChange={(e) => setTone(e.target.value)}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100"
                  >
                    <option>Simple</option>
                    <option>Professional</option>
                    <option>Friendly</option>
                    <option>Funny</option>
                  </select>
                </div>
              )}

              {/* Target language (for Translate mode) */}
              {mode === "translate" && (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-zinc-300">Target</span>
                  <select
                    onChange={(e) => setTarget(e.target.value)}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100"
                  >
                    <option>Tamil</option>
                    <option>English</option>
                  </select>
                </div>
              )}

              {/* Transform button */}
              {!loading ? (
                <button
                  onClick={transform}
                  className="w-full rounded-2xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
                >
                  Transform
                </button>
              ) : (
                <button className="w-full rounded-2xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300">
                  Generating
                </button>
              )}
            </div>

            {/* Right: Output */}
            <div className="space-y-3">
              <label className="text-sm text-zinc-300">Output</label>
              <div className="h-64 overflow-auto whitespace-pre-wrap rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-100">
                {output ? (
                  output
                ) : (
                  <span className="text-zinc-500">
                    Your transformed text will appear here.
                  </span>
                )}
              </div>
              <button
                onClick={copyOutput}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-800"
              >
                Copy
              </button>
              <p className="text-xs text-zinc-500">
                Tip: Use “Load sample” for quick demos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
