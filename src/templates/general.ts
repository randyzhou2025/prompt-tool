import type { PromptTemplate } from "@/types/prompt";

export const generalTemplate: PromptTemplate = {
  id: "general",
  name: "通用问题",
  description: "适合暂时无法归类的普通需求。",
  keywords: [],
  missingInfo: ["你希望 AI 完成什么任务", "相关背景是什么", "希望输出成什么格式", "有没有限制条件", "希望语气或风格是什么"],
  followUps: ["请先问我 3 个澄清问题", "请给我一个更简洁的版本", "请按步骤输出", "请列出需要我补充的信息"],
  build: (input) => ({
    optimizedPrompt: `请你帮我把下面的需求处理成一个清晰、可执行的结果。

原始需求：${input}

请先判断我的真实目标，并在信息不足时用 [请填写...] 占位，不要自行编造事实。

请按以下方式输出：
1. 你理解的任务目标
2. 完成这个任务需要的关键信息
3. 建议的输出结构
4. 基于现有信息可以先给出的结果
5. 我下一步应该补充的问题

请使用清楚、简洁、适合普通用户理解的语言。`,
    shortPrompt: `请帮我把“${input}”整理成一条目标清楚、格式明确、适合复制给 AI 使用的提示词。`,
    whyBetter: "原始提问信息较少。优化后要求 AI 先确认目标、列出缺失信息，并按结构输出，能减少跑题。",
  }),
};

