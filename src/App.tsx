import { Github, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { buildPrompt } from "@/engine/buildPrompt";
import { isInputTooShort, normalizeInput } from "@/engine/normalizeInput";
import { PromptInput } from "@/components/PromptInput";
import { ResultCompare } from "@/components/ResultCompare";
import { ScenarioSelector } from "@/components/ScenarioSelector";
import type { PromptResult, ScenarioId } from "@/types/prompt";

const STORAGE_KEY = "prompt-tool-selected-scenario";

function initialScenario(): ScenarioId {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as ScenarioId | null;
    return saved ?? "auto";
  } catch {
    return "auto";
  }
}

export default function App() {
  const [input, setInput] = useState("");
  const [selectedScenario, setSelectedScenario] = useState<ScenarioId>(initialScenario);
  const [result, setResult] = useState<PromptResult | null>(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const trimmedInput = useMemo(() => normalizeInput(input), [input]);

  function handleScenarioChange(value: ScenarioId) {
    setSelectedScenario(value);
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
  }

  function handleOptimize() {
    if (isInputTooShort(input)) {
      setError("先输入一句你想让 AI 帮你做的事。");
      return;
    }
    setError("");
    setResult(buildPrompt(trimmedInput, selectedScenario));
  }

  function handleUseExample(value: string) {
    setInput(value);
    setError("");
    setResult(buildPrompt(value, selectedScenario));
  }

  function handleCopied(label: string) {
    setToast(`${label}已复制`);
    window.setTimeout(() => setToast(""), 1600);
  }

  return (
    <main className="min-h-screen bg-surface">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-neutral-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-1.5 text-sm font-medium text-mint ring-1 ring-neutral-200">
              <ShieldCheck className="h-4 w-4" />
              本地整理 · 无需登录 · 免费使用
            </div>
            <h1 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">不知道怎么问 AI？</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-600">
              输入你的想法，我帮你整理成更清楚、更容易得到好结果的提问，并展示优化前后的差异。
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm text-neutral-600 ring-1 ring-neutral-200">
            <Github className="h-4 w-4 text-neutral-500" />
            <span>V0.1 规则模板版</span>
          </div>
        </header>

        <div className="grid gap-5 lg:grid-cols-[420px_minmax(0,1fr)]">
          <div className="space-y-4">
            <PromptInput
              value={input}
              error={error}
              onChange={setInput}
              onSubmit={handleOptimize}
              onUseExample={handleUseExample}
            />
            <ScenarioSelector value={selectedScenario} onChange={handleScenarioChange} />
          </div>

          <ResultCompare result={result} onCopied={handleCopied} />
        </div>
      </div>

      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-md bg-neutral-950 px-4 py-2 text-sm font-medium text-white shadow-soft">
          {toast}
        </div>
      ) : null}
    </main>
  );
}

