# AI提示词生成助手

一个面向 AI 初学者的免费提示词整理工具。用户输入一句模糊需求，工具在浏览器本地生成“优化前 / 优化后”对比、补充信息建议和下一步追问建议。

## 当前版本

V0.1：纯前端规则模板版。

- 不需要登录
- 不需要数据库
- 不接付费大模型 API
- 不上传用户输入
- 支持 Docker + Nginx 部署

## 技术栈

- Vite
- React
- TypeScript
- Tailwind CSS
- Docker
- Nginx

## 本地开发

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

构建：

```bash
npm run build
```

## Docker 部署

启动：

```bash
docker compose up -d --build
```

访问：

```text
http://127.0.0.1:3020
```

默认 Docker 构建按子路径 `/prompt-tool/` 部署生成静态资源路径。若要部署到域名根路径，启动前设置：

```bash
VITE_BASE_PATH=/ docker compose up -d --build
```

查看日志：

```bash
docker compose logs -f --tail=80
```

停止：

```bash
docker compose down
```

## 目录说明

```text
src/components   页面组件
src/engine       本地规则引擎
src/templates    场景模板
src/types        类型定义
src/utils        通用工具
```

## 后续方向

- 增加更多高频场景模板
- 增加匿名复制率统计
- 增加用户反馈
- 可选接入用户自带 API Key
- 可选增加大模型深度优化模式
