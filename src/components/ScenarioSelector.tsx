import { BriefcaseBusiness, FileText, GraduationCap, Layers3, PenLine, Sparkles, UserRoundCheck } from "lucide-react";
import type { ComponentType } from "react";
import { selectableTemplates } from "@/templates";
import type { ScenarioId } from "@/types/prompt";

interface ScenarioSelectorProps {
  value: ScenarioId;
  onChange: (value: ScenarioId) => void;
}

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  auto: Sparkles,
  copywriting: PenLine,
  work_report: BriefcaseBusiness,
  study: GraduationCap,
  resume: UserRoundCheck,
  plan: Layers3,
  general: FileText,
};

export function ScenarioSelector({ value, onChange }: ScenarioSelectorProps) {
  const options = [{ id: "auto" as ScenarioId, name: "自动判断", description: "根据输入自动选择" }, ...selectableTemplates];

  return (
    <section className="rounded-lg bg-white p-4 shadow-soft ring-1 ring-neutral-200 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-neutral-900">选择场景</h2>
          <p className="mt-1 text-xs text-neutral-500">不确定时保持自动判断即可。</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const Icon = iconMap[option.id] ?? FileText;
          const selected = value === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id as ScenarioId)}
              className={`flex min-h-16 items-center gap-2 rounded-md px-3 text-left text-sm transition focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 ${
                selected
                  ? "bg-brand text-white"
                  : "bg-neutral-50 text-neutral-700 ring-1 ring-neutral-200 hover:bg-brand-light hover:text-brand-dark"
              }`}
              title={option.description}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="font-medium">{option.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
