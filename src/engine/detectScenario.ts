import { promptTemplates } from "@/templates";
import { generalTemplate } from "@/templates/general";
import type { PromptTemplate, ScenarioScore } from "@/types/prompt";

function scoreTemplate(input: string, template: PromptTemplate): ScenarioScore {
  const matches: string[] = [];
  let score = 0;
  for (const keyword of template.keywords) {
    if (input.includes(keyword)) {
      matches.push(keyword);
      score += 1;
    }
  }
  for (const keyword of template.strongKeywords ?? []) {
    if (input.includes(keyword)) {
      score += 1;
    }
  }
  return { template, score, matches };
}

export function detectScenario(input: string): ScenarioScore {
  const scores = promptTemplates
    .filter((template) => template.id !== "general")
    .map((template) => scoreTemplate(input, template))
    .sort((a, b) => b.score - a.score);

  const winner = scores[0];
  if (!winner || winner.score <= 0) {
    return { template: generalTemplate, score: 0, matches: [] };
  }
  return winner;
}

