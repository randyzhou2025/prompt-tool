import { ArrowRight, BadgeCheck, ClipboardList, FileText, ShieldCheck } from "lucide-react";
import { CopyButton } from "./CopyButton";
import { SuggestionList } from "./SuggestionList";
import type { PromptResult } from "@/types/prompt";

interface ResultCompareProps {
  result: PromptResult | null;
  onCopied: (label: string) => void;
}

export function ResultCompare({ result, onCopied }: ResultCompareProps) {
  if (!result) {
    return (
      <section className="flex min-h-96 flex-col justify-center rounded-lg bg-white p-6 shadow-soft ring-1 ring-neutral-200">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-brand-light text-brand">
          <ClipboardList className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-center text-lg font-semibold text-neutral-900">等待你的第一条提问</h2>
        <p className="mx-auto mt-2 max-w-md text-center text-sm leading-6 text-neutral-600">
          当前版本在浏览器本地整理提问，不需要登录，也不会上传你的输入内容。
        </p>
      </section>
    );
  }

  const followUpText = result.followUps.map((item) => `- ${item}`).join("\n");

  return (
    <section className="space-y-4">
      <div className="rounded-lg bg-white p-4 shadow-soft ring-1 ring-neutral-200 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md bg-brand-light px-2.5 py-1 text-sm font-medium text-brand-dark">
              <BadgeCheck className="h-4 w-4" />
              已识别为：{result.scenarioName}
            </div>
            <h2 className="mt-3 text-lg font-semibold text-neutral-900">优化前 / 优化后</h2>
          </div>
          <CopyButton text={result.optimizedPrompt} label="复制完整提示词" variant="primary" onCopied={onCopied} />
        </div>

        <div className="grid gap-3 lg:grid-cols-[0.82fr_auto_1.18fr] lg:items-stretch">
          <div className="rounded-lg bg-neutral-50 p-4 ring-1 ring-neutral-200">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-neutral-700">
              <FileText className="h-4 w-4" />
              <span>优化前</span>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-7 text-neutral-700">{result.originalPrompt}</p>
          </div>

          <div className="hidden items-center justify-center text-neutral-300 lg:flex">
            <ArrowRight className="h-5 w-5" />
          </div>

          <div className="rounded-lg bg-blue-50 p-4 ring-1 ring-blue-100">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand-dark">
              <ShieldCheck className="h-4 w-4" />
              <span>优化后</span>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-7 text-neutral-900">{result.optimizedPrompt}</p>
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-amberSoft p-4 text-sm leading-6 text-neutral-800 ring-1 ring-amber-200">
          <span className="font-semibold">为什么这样改更好：</span>
          {result.whyBetter}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <CopyButton text={result.shortPrompt} label="复制简洁版" onCopied={onCopied} />
          <CopyButton text={followUpText} label="复制追问建议" onCopied={onCopied} />
        </div>
      </div>

      <SuggestionList missingInfo={result.missingInfo} followUps={result.followUps} />
    </section>
  );
}

