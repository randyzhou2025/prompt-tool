# AI 提问助手：产品方案与技术架构

## 1. 项目定位

项目名称暂定：AI 提问助手

一句话定位：

> 把用户随便写的一句话，整理成 AI 更容易理解、可以直接复制使用的高质量提问。

本工具不替代 ChatGPT、豆包、DeepSeek、Kimi、Claude 等 AI 工具，而是作为它们前面的“提问整理器”。用户输入一个模糊想法，工具输出优化前/优化后对比、可复制提示词、补充信息建议和下一步追问建议。

第一版遵守 KISS 原则和 MVP 原则：

- 不做提示词大全
- 不做复杂模板市场
- 不做登录注册
- 不做数据库
- 不接付费大模型 API
- 不做聊天机器人
- 不做多页面复杂系统

V0.1 只验证一个核心问题：

> 用户看到“优化前/优化后”的差异后，是否愿意复制优化后的提示词去 AI 工具中使用。

## 2. 用户问题

目标用户是 AI 初学者和轻度使用者。他们通常不是不知道 AI 工具存在，而是不知道怎么把需求说清楚。

典型原始输入：

```text
帮我写个周报
```

```text
帮我写一篇小红书文案
```

```text
帮我分析一下这个客户
```

```text
帮我做个方案
```

这些输入的问题是：

- 目标不清楚
- 背景缺失
- 输出格式缺失
- 语气和风格缺失
- 限制条件缺失
- 用户不知道下一步怎么追问

工具要解决的不是“替用户得到最终答案”，而是“帮用户把问题问好”。

## 3. 与直接使用 AI 优化提示词相比的优势

真正的竞争场景不是“用户不会优化提示词”，而是用户可以直接在 AI 工具中输入：

```text
请帮我优化下面这段提示词：……
```

因此本工具的优势不能建立在“模型更聪明”上，而要建立在“使用成本更低、输出更稳定、体验更适合新手”上。

核心优势：

1. 用户不用知道“可以让 AI 优化提示词”
   - 工具入口直接写成“你想让 AI 帮你做什么？”
   - 用户只需要输入原始想法，不需要写元指令。

2. 一步完成
   - 直接在 AI 工具里通常是：原始需求 -> 让 AI 优化 -> 复制优化结果 -> 再使用。
   - 本工具是：原始需求 -> 直接得到可复制提示词。

3. 输出结构固定
   - 直接问 AI 时，输出格式可能不稳定。
   - 本工具固定输出：优化前、优化后、为什么更好、还可以补充什么、下一步追问。

4. 对比感强
   - AI 工具通常只给优化结果。
   - 本工具突出“优化前/优化后”对比，让用户立刻看到差异。

5. 更像工具，不像聊天
   - 不进入多轮对话。
   - 不讲提示词理论。
   - 不输出冗长解释。
   - 目标是 10 秒内完成复制。

产品原则：

> 本工具的价值不是 AI 能力更强，而是把“提示词优化”做成低门槛、固定结构、即时对比、可复制的工具体验。

## 4. MVP 功能范围

V0.1 只做一个主流程：

1. 用户输入一句原始需求
2. 用户可选一个场景，也可以保持自动判断
3. 点击“优化提问”
4. 系统生成优化前/优化后对比
5. 用户一键复制优化后的提示词

首版场景：

- 自动判断
- 写文案
- 办公汇报
- 学习辅导
- 改简历
- 做方案
- 通用问题

V0.1 不做：

- 登录注册
- 用户中心
- 付费
- 收藏夹
- 历史记录云同步
- 社区
- 模板市场
- 后端管理系统
- 大模型 API 接入
- 本地大模型运行
- 浏览器插件

## 5. 页面设计

V0.1 只有一个页面。首页即工具页。

页面结构：

1. 顶部标题区
   - 标题：不知道怎么问 AI？
   - 副标题：输入你的想法，我帮你整理成更清楚、更容易得到好结果的提问。

2. 输入区
   - 一个大输入框
   - 占位示例：例如：帮我写一篇小红书文案

3. 场景选择
   - 使用轻量按钮或 segmented control
   - 默认“自动判断”
   - 用户不选择也可以直接使用

4. 主按钮
   - 文案：优化提问

5. 输出区
   - 优化前
   - 优化后
   - 为什么这样改更好
   - 你还可以补充
   - 下一步追问建议

6. 复制按钮
   - 复制完整提示词
   - 复制简洁版
   - 复制追问建议

用户体验要求：

- 首屏必须直接可用，不做营销落地页
- 不强制登录
- 输入框和按钮必须足够明显
- 输出不能太长
- 复制按钮要醒目
- 移动端可用
- 空输入、过短输入、无法识别场景都要有友好反馈

## 6. 输出格式

内部统一结果结构：

```ts
export interface PromptResult {
  originalPrompt: string;
  scenarioId: string;
  scenarioName: string;
  optimizedPrompt: string;
  shortPrompt: string;
  whyBetter: string;
  missingInfo: string[];
  followUps: string[];
}
```

示例输出：

```text
优化前：
帮我写个周报

优化后：
请你扮演一名职场办公助手，帮我整理一份清晰、简洁、适合提交给[领导/团队]的周报。

我的本周工作内容是：[请填写具体工作内容]
希望突出的是：[成果/进展/问题/计划]
语气要求：[正式/简洁/积极]

请按照以下结构输出：
1. 本周完成的工作
2. 关键进展
3. 遇到的问题
4. 下周计划
5. 需要支持的事项

为什么这样改更好：
原来的提问缺少背景、对象和输出格式。优化后 AI 更容易生成一份可以直接使用的周报。

你还可以补充：
- 本周具体做了哪些事
- 周报发给谁看
- 是否需要突出成果
- 是否有未完成事项

下一步追问：
- 请帮我改得更正式一点
- 请压缩到 200 字以内
- 请改成适合发给领导的版本
```

## 7. 核心实现方案

前期不使用付费大模型 API。V0.1 采用：

> 本地规则引擎 + 本地场景模板库

实现方式：

```text
用户输入
  ↓
场景识别
  ↓
选择模板
  ↓
填充用户原始需求
  ↓
生成结构化结果
  ↓
前端渲染
```

本地规则负责：

- 根据关键词判断场景
- 用户手动选择场景时优先使用用户选择
- 无法判断时走通用模板
- 生成固定格式输出
- 提供场景化补充信息
- 提供场景化追问建议

本地规则不负责：

- 深度理解长文本
- 像大模型一样自由生成
- 替用户编造具体事实
- 处理复杂业务上下文

能力边界要在产品设计中保持诚实。推荐页面表达：

> 帮你把模糊需求整理成更清楚、更容易复制使用的 AI 提问方式。

避免表达：

> 智能优化所有提示词。

## 8. 技术选型

### 8.1 总体结论

V0.1 推荐：

```text
Vite + React + TypeScript + Tailwind CSS
纯前端静态应用
Docker + Nginx 部署
无后端
无数据库
无付费 API
```

选择理由：

- Vite 启动快，适合轻量工具
- React 组件化方便，后续扩展容易
- TypeScript 适合维护模板和规则配置
- Tailwind CSS 能快速做出干净界面
- 纯前端可降低部署和维护复杂度
- Docker + Nginx 能统一到自己的云服务器部署方式

### 8.2 为什么不直接采用 ExamMaster 的完整架构

ExamMaster 当前架构是：

```text
Vite + React + TypeScript + Tailwind
Fastify API
PostgreSQL
Drizzle ORM
JWT 登录
Docker Compose
Nginx 反代
```

这个架构适合考试系统，因为它需要：

- 用户登录
- 授权
- 登录日志
- 活跃统计
- 后台管理
- PostgreSQL 持久化

但 PromptTool V0.1 暂时不需要这些能力。照搬完整架构会增加复杂度，不符合 KISS 和 MVP。

PromptTool 应复用 ExamMaster 中已经验证过的部分：

- Vite
- React
- TypeScript
- Tailwind
- Docker + Nginx 静态部署
- 子路径部署思路

暂不复用：

- Fastify
- PostgreSQL
- Drizzle
- JWT
- 后台管理

## 9. 前端架构

建议目录结构：

```text
/Users/Randy/Cursor/PromptTool
├── README.md
├── PRODUCT_TECHNICAL_PLAN.md
├── package.json
├── package-lock.json
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
└── src
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── components
    │   ├── PromptInput.tsx
    │   ├── ScenarioSelector.tsx
    │   ├── ResultCompare.tsx
    │   ├── CopyButton.tsx
    │   └── SuggestionList.tsx
    ├── engine
    │   ├── detectScenario.ts
    │   ├── buildPrompt.ts
    │   └── normalizeInput.ts
    ├── templates
    │   ├── index.ts
    │   ├── copywriting.ts
    │   ├── workReport.ts
    │   ├── study.ts
    │   ├── resume.ts
    │   ├── plan.ts
    │   └── general.ts
    ├── types
    │   └── prompt.ts
    └── utils
        └── clipboard.ts
```

### 9.1 组件职责

`PromptInput.tsx`

- 输入用户原始需求
- 控制输入长度
- 处理空输入提示

`ScenarioSelector.tsx`

- 展示场景按钮
- 默认自动判断
- 手动选择优先级高于自动判断

`ResultCompare.tsx`

- 展示优化前/优化后
- 展示为什么更好
- 展示复制按钮

`SuggestionList.tsx`

- 展示缺失信息
- 展示下一步追问建议

`CopyButton.tsx`

- 使用浏览器 Clipboard API
- 复制成功后给出轻提示

### 9.2 规则引擎职责

`detectScenario.ts`

- 接收用户输入
- 对每个模板关键词打分
- 返回分数最高的场景
- 无命中时返回 `general`

`buildPrompt.ts`

- 接收用户输入和场景模板
- 生成 `PromptResult`

`normalizeInput.ts`

- trim 输入
- 合并多余空白
- 做长度限制

## 10. 模板设计

场景模板结构：

```ts
export interface PromptTemplate {
  id: string;
  name: string;
  keywords: string[];
  description: string;
  build: (input: string) => {
    optimizedPrompt: string;
    shortPrompt: string;
    whyBetter: string;
  };
  missingInfo: string[];
  followUps: string[];
}
```

办公汇报模板示例：

```ts
export const workReportTemplate: PromptTemplate = {
  id: "work_report",
  name: "办公汇报",
  keywords: ["周报", "汇报", "总结", "工作", "领导", "日报", "月报"],
  description: "适合周报、日报、工作总结、项目汇报等场景",
  build: (input) => ({
    optimizedPrompt: `请你扮演一名职场办公助手，帮我基于以下需求整理一份清晰、简洁、适合提交给[领导/团队]的内容。

原始需求：${input}

请先向我确认以下信息，或在信息不足时用[请填写...]占位：
1. 汇报对象是谁
2. 具体工作内容是什么
3. 希望突出成果、问题还是计划
4. 字数和语气要求

请按照结构化格式输出，避免空泛表达。`,
    shortPrompt: `请帮我把“${input}”整理成一份结构清晰、适合提交给领导或团队的工作汇报。`,
    whyBetter: "原始提问缺少对象、背景和输出格式。优化后明确了角色、补充信息和结构要求。",
  }),
  missingInfo: ["具体工作内容", "汇报对象", "希望突出什么", "字数要求"],
  followUps: ["请改得更正式一点", "请压缩到 200 字以内", "请突出工作成果"],
};
```

关键词打分规则：

```text
用户手动选择场景：直接使用该场景
自动判断：
  每命中一个关键词 +1
  命中强关键词 +2
  最高分大于 0 时使用最高分场景
  全部为 0 时使用通用模板
```

## 11. Docker 部署方案

虽然 V0.1 是纯前端静态应用，但部署方式统一使用 Docker。

### 11.1 容器结构

V0.1 只有一个容器：

```text
prompt_tool_web
  └── Nginx 提供 Vite 构建后的静态文件
```

生产访问链路：

```text
用户浏览器
  ↓
云服务器 Nginx / 宝塔 / 反向代理
  ↓
127.0.0.1:3020
  ↓
prompt_tool_web 容器内 Nginx
  ↓
静态页面
```

### 11.2 Dockerfile

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY index.html vite.config.ts tsconfig.json postcss.config.js tailwind.config.js ./
COPY src ./src
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

### 11.3 nginx.conf

```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    gzip on;
    gzip_types text/css application/javascript application/json;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 11.4 docker-compose.yml

```yaml
services:
  prompt_tool_web:
    build:
      context: .
      dockerfile: Dockerfile
    image: prompt-tool-web:latest
    container_name: prompt_tool_web
    restart: unless-stopped
    ports:
      - "127.0.0.1:3020:80"
```

选择 `3020` 是为了避免和 ExamMaster 当前生产端口 `3010/3011` 冲突。

### 11.5 部署命令

```bash
docker compose up -d --build
```

查看日志：

```bash
docker compose logs -f --tail=80
```

停止服务：

```bash
docker compose down
```

## 12. 后续后端演进方案

V0.1 不做后端。

如果后续需要统计和远程管理，可以升级为 V0.2：

```text
前端容器 prompt_tool_web
后端容器 prompt_tool_api
数据库容器 prompt_tool_postgres
```

参考 ExamMaster 的成熟方式：

- Fastify
- PostgreSQL
- Drizzle ORM
- Docker Compose
- Nginx `/api` 反代

但后端只在确实需要以下能力时再引入：

- 记录匿名复制率
- 收集用户反馈
- 管理模板版本
- 查看高频输入场景
- 用户收藏提示词
- 接入用户自带 API Key
- 接入服务端大模型 API

V0.2 的 API 可以很少：

```text
POST /api/events/copy
POST /api/events/feedback
GET  /api/templates/version
GET  /api/health
```

V0.3 再考虑：

```text
POST /api/optimize-prompt
```

用于大模型深度优化模式。

## 13. 本地存储与隐私

V0.1 默认不上传用户输入，所有优化过程在浏览器本地完成。

可以使用 localStorage 保存少量本地偏好：

- 最近选择的场景
- 是否显示简洁版
- 复制成功提示状态不需要持久化

不保存：

- 用户输入历史
- 用户生成结果
- 个人身份信息

产品可展示隐私说明：

> 当前版本在你的浏览器本地整理提问，不需要登录，也不会上传你的输入内容。

这对免费工具有信任价值。

## 14. 用户体验验收标准

V0.1 完成标准：

1. 打开页面后，用户 3 秒内能理解怎么用
2. 不登录即可使用
3. 输入一句话后，可以立即生成结果
4. 输出包含优化前/优化后对比
5. 优化后提示词可以一键复制
6. 场景自动判断有基本准确性
7. 手动选择场景可以覆盖自动判断
8. 移动端和桌面端都可用
9. 空输入有友好提示
10. Docker 可以一条命令启动

核心指标：

- 点击优化次数
- 复制按钮点击率
- 移动端可用性
- 用户是否愿意再次使用

如果未来加统计，最关键指标是复制率：

> 生成后复制的人越多，说明工具越有实际价值。

## 15. 开发里程碑

### V0.1

目标：可上线的纯前端 Docker 版工具。

功能：

- 单页面工具
- 输入框
- 场景选择
- 本地场景识别
- 本地模板生成
- 优化前/优化后对比
- 为什么更好
- 补充信息建议
- 下一步追问建议
- 一键复制
- Docker 部署

### V0.2

目标：提升体验和传播。

可选功能：

- 示例输入按钮
- 复制简洁版
- 生成分享卡片
- 用户反馈按钮：好用 / 不好用
- 本地模板继续扩充
- 简单匿名统计

### V0.3

目标：提供更智能的增强模式。

可选功能：

- 用户自带 API Key
- 服务端可选大模型 API
- 本地 Ollama 模式
- 模板远程更新
- 收藏常用提示词

## 16. 风险与应对

风险 1：纯模板不够智能

应对：

- 首版聚焦高频场景
- 不承诺“智能优化所有提示词”
- 用占位符和补充信息降低误导
- 后续再加大模型增强模式

风险 2：用户觉得和直接问 AI 差不多

应对：

- 强化优化前/优化后视觉对比
- 输出固定且短
- 强化一键复制
- 做成工具体验，不做聊天体验

风险 3：场景识别不准确

应对：

- 默认提供手动场景按钮
- 自动判断只做辅助
- 无法判断走通用模板

风险 4：产品变复杂

应对：

- V0.1 不做账号、不做数据库、不做历史
- 每个新功能都问：是否提升“输入 -> 对比 -> 复制”的主流程

## 17. 最终技术决策

PromptTool V0.1 最终采用：

```text
前端：Vite + React + TypeScript
样式：Tailwind CSS
核心能力：本地规则引擎 + 本地模板库
状态：React state，必要时少量 localStorage
后端：无
数据库：无
模型 API：无
部署：Docker + Nginx 静态服务
端口：127.0.0.1:3020
```

这套方案符合当前目标：

- 免费
- 简单
- 快速上线
- 云服务器 Docker 统一部署
- 不产生 API 成本
- 用户体验稳定
- 后续可平滑扩展

第一版的核心不是证明技术复杂度，而是证明用户愿意使用这个“提问整理器”。

