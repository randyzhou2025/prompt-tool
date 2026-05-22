import { CircleAlert, MessageSquarePlus } from "lucide-react";

interface SuggestionListProps {
  missingInfo: string[];
  followUps: string[];
}

export function SuggestionList({ missingInfo, followUps }: SuggestionListProps) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <section className="rounded-lg bg-white p-4 ring-1 ring-neutral-200">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-neutral-900">
          <CircleAlert className="h-4 w-4 text-amber-600" />
          <span>你还可以补充</span>
        </div>
        <ul className="space-y-2 text-sm text-neutral-700">
          {missingInfo.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg bg-white p-4 ring-1 ring-neutral-200">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-neutral-900">
          <MessageSquarePlus className="h-4 w-4 text-mint" />
          <span>下一步追问</span>
        </div>
        <ul className="space-y-2 text-sm text-neutral-700">
          {followUps.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

