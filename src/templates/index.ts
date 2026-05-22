import { copywritingTemplate } from "./copywriting";
import { generalTemplate } from "./general";
import { planTemplate } from "./plan";
import { resumeTemplate } from "./resume";
import { studyTemplate } from "./study";
import { workReportTemplate } from "./workReport";
import type { PromptTemplate } from "@/types/prompt";

export const promptTemplates: PromptTemplate[] = [
  copywritingTemplate,
  workReportTemplate,
  studyTemplate,
  resumeTemplate,
  planTemplate,
  generalTemplate,
];

export const selectableTemplates = promptTemplates.filter((template) => template.id !== "general");

export function getTemplateById(id: string): PromptTemplate {
  return promptTemplates.find((template) => template.id === id) ?? generalTemplate;
}

