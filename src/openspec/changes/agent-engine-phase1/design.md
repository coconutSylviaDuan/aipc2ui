## Context

当前项目是一个 React + TypeScript 前端应用（A2UI 管理平台），AIStudio 页面仅有静态 mock UI。plan.md 定义了完整的 11 阶段 Agent 引擎工作流，Phase 1 聚焦阶段 0-4：从用户输入自然语言需求到生成可执行计划。

系统架构为三层：React 前端（展现层）← WebSocket → Python FastAPI（编排层）← CLI → OpenCode（AI 执行层）。前端不直接调用 OpenCode，Python 做中间编排。

关键约束：
- OpenCode CLI 以独立进程运行在 git worktree 中
- 每个阶段有人工门禁（确认/修正/拒绝）
- 修正循环依赖 OpenCode 会话连续性（同一进程保持存活）
- 并发限制为 2（asyncio.Semaphore）

## Goals / Non-Goals

**Goals:**
- Phase 1 用户能输入需求 → 获得结构化分析 → 查看资产匹配 → 获得实施计划 + 任务清单
- OpenCode 能理解项目组件/模板结构，产出符合 JSON Schema 的结构化结果
- Python 编排层能管理完整的 5 阶段状态机，驱动 OpenCode 执行各阶段任务
- 前端能通过 WebSocket 实时接收阶段切换、日志流、中间结果，并提供修正交互

**Non-Goals:**
- 不实现阶段 5-11（代码生成、编译验证、推送、归档、经验沉淀）—— 那是 Phase 2/3
- 不修改现有页面（Workflows、Templates、Permissions 等）
- 不连接真实的 Registry API（阶段 2 使用 mock 数据，等 A 方提供接口后再对接）
- 不做长期记忆存储（SQLite/JSONL）—— Phase 3

## Decisions

### 1. 前端状态管理：Zustand

选择 Zustand 而非 Redux/Jotai：
- 当前 stores/index.ts 为空，无历史包袱
- Zustand 的 API 简洁，适合中等复杂度的状态机场景
- 天然支持 TypeScript，不需要额外类型体操
- 与 React 18 无缝集成，无 Provider 包裹需求

不选择 Redux（过于重型，模板代码多）、Jotai（原子化模型不适合流程状态机）。

### 2. 图表库：Recharts

阶段 3 匹配评分需要雷达图。选择 Recharts：
- 基于 React 原生组件，声明式 API
- 体积小（~150KB gzipped 对比 ECharts ~300KB+）
- 雷达图、柱状图开箱即用
- 不选 ECharts：功能强大但体积大，且命令式 API 在 React 中需要额外封装

### 3. WebSocket：浏览器原生 API

选择 `new WebSocket()` 而非 Socket.IO 或其他封装库：
- 后端 FastAPI 原生支持 WebSocket，不需要额外适配层
- 通信模式简单：Python 推送 JSON 事件，前端接收并更新 store
- Socket.IO 的 room/channel 抽象在这里是过度设计——每个任务一个 WS 连接即可
- 心跳和重连逻辑封装在 `services/ws.ts` 中（简单状态机：connecting → connected → disconnected → reconnecting）

### 4. AIStudio 页面策略：渐进重构

在现有 AIStudio.tsx 基础上重构，而非新建页面：
- 路由已存在（/studio），不需要改 App.tsx
- 保留左侧栏结构（TemplateInfo + PaneList + PromptTemplateList），但改为动态数据
- 中间区域从固定三区（CodePanel + PromptEditor + ActionBar）改为阶段驱动的条件渲染
- 好处：改动范围可控，不影响其他页面

### 5. OpenCode 通信：CLI stdin/stdout + JSON 解析

Python 通过 subprocess 管理 OpenCode CLI 进程：
- 启动时注入 project context（--system-prompt、--rules）
- 通过 stdin 发送 prompt，stdout 流式读取
- 输出格式约定：OpenCode 在 JSON 块前后加标记 `<<<JSON_START>>>` / `<<<JSON_END>>>` 便于解析
- 超时控制：单次调用 120s，超时重试 1 次
- 会话保持：同一 task 的多次调用复用同一个 OpenCode 进程（通过 stdin 连续交互）

备选方案考虑：HTTP API 模式（需要 OpenCode 启动 HTTP server，增加复杂度，对单任务场景过度设计）。

### 6. 修正循环实现：OpenCode 会话内状态

修正不是"重新调用"，而是"在同一会话中追加指令"：
- Python 发送 `CORRECTION: {user_feedback}` 到 OpenCode stdin
- OpenCode 基于会话上下文（已有上次输出 + 项目分析）重新生成
- 不需要重新扫描代码库，速度快
- Python 端同步维护 corrections[] 数组，用于前端展示修正历史

## Risks / Trade-offs

- **[R] OpenCode CLI 接口不稳定** → 约定 JSON 标记格式，Python 端做容错解析（trim 空白、处理 markdown 代码块包裹等），输出验证失败时重试
- **[R] OpenCode 进程僵死** → 超时 120s + asyncio.wait_for，僵死进程 SIGKILL 清理，状态变为 BLOCKED
- **[R] 前端 WebSocket 断开** → 自动重连（最多 3 次，指数退避），重连成功后拉取当前状态快照，后台继续执行
- **[R] Phase 1 没有真实 Registry API** → 阶段 2 使用 Python 端本地 mock 数据（基于现有组件/模板目录结构生成），后续替换为真实 API 调用
- **[R] 前端修正循环 UX 复杂度** → CorrectionPanel 设计为单一可复用组件，阶段 1/3/4 共享相同的修正交互模式，减少实现和测试成本

## Open Questions

1. OpenCode CLI 的具体参数格式？需确认 OpenCode 是否支持 --system-prompt、--rules 等参数，或需通过文件配置
2. Python 后端部署在哪？与前端同机部署（localhost）还是独立服务？影响 WebSocket URL 配置
3. 阶段 2 的 Registry API 何时可用？决定了 mock 数据需要多逼真
