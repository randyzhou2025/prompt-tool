import { detectScenario } from "./detectScenario";
import { normalizeInput } from "./normalizeInput";
import { getTemplateById } from "@/templates";
import type { PromptResult, ScenarioId } from "@/types/prompt";

export function buildPrompt(input: string, selectedScenario: ScenarioId): PromptResult {
  const originalPrompt = normalizeInput(input);
  const template =
    selectedScenario === "auto" ? detectScenario(originalPrompt).template : getTemplateById(selectedScenario);
  const built = template.build(originalPrompt);

  return {
    originalPrompt,
    scenarioId: template.id,
    scenarioName: template.name,
    optimizedPrompt: built.optimizedPrompt,
    shortPrompt: built.shortPrompt,
    whyBetter: built.whyBetter,
    missingInfo: template.missingInfo,
    followUps: template.followUps,
  };
}

