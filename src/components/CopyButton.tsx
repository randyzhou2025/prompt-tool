import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { copyText } from "@/utils/clipboard";

interface CopyButtonProps {
  text: string;
  label: string;
  variant?: "primary" | "secondary";
  onCopied?: (label: string) => void;
}

export function CopyButton({ text, label, variant = "secondary", onCopied }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyText(text);
    if (!ok) return;
    setCopied(true);
    onCopied?.(label);
    window.setTimeout(() => setCopied(false), 1200);
  }

  const classes =
    variant === "primary"
      ? "bg-brand text-white hover:bg-brand-dark focus:ring-brand"
      : "bg-white text-neutral-800 ring-1 ring-neutral-200 hover:bg-neutral-50 focus:ring-brand";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${classes}`}
      title={label}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      <span>{copied ? "已复制" : label}</span>
    </button>
  );
}

