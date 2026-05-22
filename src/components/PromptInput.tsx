import { Lightbulb, Wand2 } from "lucide-react";

interface PromptInputProps {
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onUseExample: (value: string) => void;
}

const examples = ["帮我写个周报", "帮我写一篇小红书文案", "帮我优化简历里的项目经历", "帮我做一个活动方案"];

export function PromptInput({ value, error, onChange, onSubmit, onUseExample }: PromptInputProps) {
  return (
    <section className="rounded-lg bg-white p-4 shadow-soft ring-1 ring-neutral-200 sm:p-5">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-neutral-900">
        <Wand2 className="h-4 w-4 text-brand" />
        <span>输入你的原始想法</span>
      </div>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="例如：帮我写一篇小红书文案"
        maxLength={300}
        className="min-h-40 w-full resize-y rounded-md border border-neutral-200 bg-neutral-50 px-3 py-3 text-base leading-7 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
      />

      <div className="mt-2 flex items-center justify-between gap-3 text-xs text-neutral-500">
        <span>只需要一句话，越接近日常表达越好。</span>
        <span>{value.length}/300</span>
      </div>

      {error ? (
        <div className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-100">{error}</div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => onUseExample(example)}
            className="inline-flex min-h-9 items-center rounded-md bg-neutral-100 px-3 text-sm text-neutral-700 transition hover:bg-brand-light hover:text-brand-dark"
          >
            {example}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onSubmit}
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-brand px-4 text-base font-semibold text-white shadow-sm transition hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
      >
        <Lightbulb className="h-5 w-5" />
        优化提问
      </button>
    </section>
  );
}

