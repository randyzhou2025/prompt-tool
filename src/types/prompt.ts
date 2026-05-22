export type ScenarioId =
  | "auto"
  | "copywriting"
  | "work_report"
  | "study"
  | "resume"
  | "plan"
  | "general";

export interface PromptResult {
  originalPrompt: string;
  scenarioId: Exclude<ScenarioId, "auto">;
  scenarioName: string;
  optimizedPrompt: string;
  shortPrompt: string;
  whyBetter: string;
  missingInfo: string[];
  followUps: string[];
}

export interface PromptTemplate {
  id: Exclude<ScenarioId, "auto">;
  name: string;
  description: string;
  keywords: string[];
  strongKeywords?: string[];
  missingInfo: string[];
  followUps: string[];
  build: (input: string) => {
    optimizedPrompt: string;
    shortPrompt: string;
    whyBetter: string;
  };
}

export interface ScenarioScore {
  template: PromptTemplate;
  score: number;
  matches: string[];
}

