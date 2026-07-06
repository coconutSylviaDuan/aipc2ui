## Why

当前 AIStudio 页面是完全静态的 mock UI，无法实际驱动 AI 生成代码。plan.md 定义了完整的 Agent 引擎工作流（11 阶段），但一行都未实现。Phase 1 是第一步——让用户能从自然语言需求出发，经过 AI 结构化分析、资产匹配、计划生成，最终拿到可执行的任务清单。这是整个 A2UI 平台从"画皮 demo"变成"可用的 AI 工作台"的关键里程碑。

## What Changes

- **新增 OpenCode 配置体系**: 创建项目级 OpenCode 上下文（组件清单、模板文档、API 契约、编码规范）和阶段 1/3/4 的 prompt 模板（含 JSON Schema 输出约束），让 OpenCode 能理解本项目并产出结构化结果
- **新增 Python 编排层**: 实现阶段状态机（0→1→2→3→4）、WebSocket 实时通道、OpenCode CLI 进程管理（spawn/stdout 解析/超时处理）、信号量并发控制、git worktree 隔离、修正记忆数组
- **重构 AIStudio 页面**: 从静态 demo 改造为阶段驱动的渐进式工作台——需求输入 → 实时进度 → 结构化需求展示+修正循环 → 匹配评分雷达图 → 计划看板+风险清单
- **新增前端基础设施**: Zustand 状态管理（任务状态机、阶段产出物、WebSocket 连接）、API 层（HTTP + WebSocket client）、完整类型定义（TaskState、StructuredRequirement、MatchResult、Plan 等）
- **新增 6 个前端组件**: RequirementInput、StageProgress、StructuredRequirementCard、MatchResultPanel（含雷达图）、PlanBoard（含风险卡片）、CorrectionPanel（复用于阶段 1/3/4）

## Capabilities

### New Capabilities
- `opencode-config`: OpenCode 的 system prompt、项目上下文（组件/模板/API 文档）、约束规则、评分标准，以及阶段 1/3/4 的 prompt 模板和 JSON Schema 输出规范
- `agent-orchestrator`: Python FastAPI 编排层——阶段状态机、WebSocket 通道、OpenCode CLI 进程生命周期管理、worktree 隔离、信号量并发控制、修正记忆管理
- `agent-workbench-ui`: React 前端 AI 工作台——需求输入、阶段进度指示器、结构化需求展示与修正循环、资产匹配评分雷达图、实施计划看板与风险清单、实时日志流

### Modified Capabilities
<!-- None - all existing pages (Workflows, Templates, Permissions, etc.) remain unchanged -->

## Impact

- **新增依赖**: zustand (状态管理)、recharts (雷达图)、Python: fastapi、websockets、asyncio
- **新增文件**: `src/stores/agentStore.ts`、`src/services/api.ts`、`src/services/ws.ts`、`src/types/agent.ts`、OpenCode 配置目录 `.codex/`、Python 后端 `backend/`
- **修改文件**: `src/pages/studio/AIStudio.tsx`（从静态 mock 重构为阶段驱动工作台）、`src/App.tsx`（如需要新路由）
- **不影响**: 其他页面（Workflows、Templates、Permissions、Logs 等）保持不变
