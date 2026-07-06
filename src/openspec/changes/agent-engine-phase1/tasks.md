## 1. OpenCode 配置

- [x] 1.1 创建 `.codex/` 目录结构（context/、rules/、prompts/）
- [x] 1.2 编写 system prompt（角色定义 + 技术栈 + 编码规范 + 业务领域）
- [x] 1.3 生成 `context/components.md`（扫描 src/components/ 的脚本或手动编写）
- [x] 1.4 生成 `context/templates.md`（模板清单和布局说明）
- [x] 1.5 生成 `context/apis.md`（可用 API 端点清单）
- [x] 1.6 编写 `context/conventions.md`（Tailwind 用法、文件命名、import 顺序）
- [x] 1.7 编写 `rules/constraints.md`（硬约束：不改公共组件、不改路由、不建表）
- [x] 1.8 编写 `rules/scoring-guide.md`（阶段 3 评分标准的判断依据）
- [x] 1.9 编写 `prompts/stage1-structure.md` + JSON Schema（需求结构化 prompt）
- [x] 1.10 编写 `prompts/stage3-match.md` + JSON Schema（资产匹配 prompt）
- [x] 1.11 编写 `prompts/stage4-plan.md` + JSON Schema（实施计划 prompt）

## 2. Python 编排层

- [x] 2.1 初始化 FastAPI 项目结构（backend/ 目录、requirements.txt）
- [x] 2.2 实现阶段状态机（AgentState 枚举 + 状态流转逻辑）
- [x] 2.3 实现 WebSocket 端点 `ws://<host>/ws/{task_id}`（推送 stage_change/log/result/error/progress）
- [x] 2.4 实现 OpenCode CLI 进程管理（asyncio.subprocess spawn/stdin/stdout 流式读取/超时/清理）
- [x] 2.5 实现 JSON 标记解析（`<<<JSON_START>>>` / `<<<JSON_END>>>` 提取 + Schema 验证）
- [x] 2.6 实现任务初始化流程（生成 task_id、信号量、worktree、pnpm install）
- [x] 2.7 实现信号量并发控制（asyncio.Semaphore(2)）
- [x] 2.8 实现 git worktree 管理（创建/切换/清理）
- [x] 2.9 实现修正记忆管理（corrections 数组 + CORRECTION 指令转发）
- [x] 2.10 实现阶段 1 编排：加载 stage1 prompt → 填充占位符 → 发送 OpenCode → 解析输出 → 推送前端
- [x] 2.11 实现阶段 2 编排：扫描本地目录生成 mock 资产列表 → 推送前端
- [x] 2.12 实现阶段 3 编排：加载 stage3 prompt → 填充需求+资产 → 发送 OpenCode → 解析输出 → 推送前端
- [x] 2.13 实现阶段 4 编排：加载 stage4 prompt → 填充确认数据 → 发送 OpenCode → 解析输出 → 推送前端
- [x] 2.14 实现阶段 5 编排：基于计划生成任务清单 Markdown → 推送前端
- [x] 2.15 实现 REST API 端点（POST /api/tasks、GET /api/tasks/{id}/state）
- [x] 2.16 实现超时和错误处理（120s 超时、重试 1 次、BLOCKED 状态、SIGKILL 清理）

## 3. React 前端基础设施

- [x] 3.1 安装新依赖：zustand、recharts
- [x] 3.2 创建 `src/types/agent.ts`（TaskState、Stage、StructuredRequirement、MatchResult、Plan、RiskItem 等类型）
- [x] 3.3 创建 `src/stores/agentStore.ts`（Zustand store：task_id、stage、各阶段产出物、corrections、logs、ws_status）
- [x] 3.4 创建 `src/services/api.ts`（createTask、getTaskState，统一错误处理）
- [x] 3.5 创建 `src/services/ws.ts`（WebSocket 封装：connect/send/on/close + 自动重连 + 心跳）

## 4. AIStudio 页面重构

- [x] 4.1 重构 AIStudio.tsx：从静态 mock 改为阶段驱动渲染（根据 agentStore.stage 条件渲染不同面板）
- [x] 4.2 创建 `RequirementInput` 组件：需求输入 Textarea + 提交按钮（空值时 disabled）+ 排队状态提示
- [x] 4.3 创建 `StageProgress` 组件：阶段列表 + 当前阶段高亮 + completed/active/pending/blocked 图标
- [x] 4.4 创建 `ConnectionIndicator` 组件：WebSocket 状态灯（绿/黄/红）+ 重试按钮

## 5. 阶段 1 前端组件

- [x] 5.1 创建 `StructuredRequirementCard` 组件：业务类型标签 + 组件/模板/API 列表 + 置信度进度条 + 分析文本
- [x] 5.2 创建 `ConfidenceBadge` 子组件：>= 70% 绿色，< 70% 黄色警告

## 6. 阶段 3 前端组件

- [x] 6.1 创建 `MatchResultPanel` 组件：匹配项列表 + 决策标签（use/extend/create）
- [x] 6.2 创建 `ScoreRadar` 子组件：Recharts RadarChart，5 维度（功能/接口/UI/扩展/风险）
- [x] 6.3 创建 `GapList` 子组件：缺失项列表，严重度颜色标识（high=红/medium=黄/low=灰）
- [x] 6.4 创建 `RecommendationCard` 子组件：推荐方案汇总

## 7. 阶段 4 前端组件

- [x] 7.1 创建 `PlanBoard` 组件：方案概述 + 步骤卡片列表 + 总预估工时
- [x] 7.2 创建 `PlanStepCard` 子组件：步骤序号、描述、预估工时、涉及文件
- [x] 7.3 创建 `FileChangeList` 子组件：文件变更清单（新增绿色/修改黄色/删除红色）
- [x] 7.4 创建 `RiskCard` 子组件：风险级别颜色标识 + 描述 + 缓解措施 + 备用方案
- [x] 7.5 创建 `PreCheckList` 子组件：前置检查项勾选列表

## 8. 阶段 5 前端组件

- [x] 8.1 创建 `TaskMarkdownEditor` 组件：Markdown 编辑器（textarea + 实时预览），可编辑 + 确认/拒绝按钮

## 9. 通用交互组件

- [x] 9.1 创建 `CorrectionPanel` 组件：修正历史时间线 + 修正输入框 + 提交按钮（复用于阶段 1/3/4）
- [x] 9.2 创建 `GateActions` 组件：统一的门禁操作按钮组（✅确认 / ✏️修正 / ❌拒绝）
- [x] 9.3 创建 `LogPanel` 组件：实时日志流展示，自动滚动到底部，支持展开/折叠

## 10. 集成与验证

- [x] 10.1 端到端联调：前端 → WebSocket → Python → OpenCode → 返回 → 前端展示
- [x] 10.2 测试修正循环：提交修正意见 → OpenCode 重新生成 → 前端更新展示
- [x] 10.3 测试异常路径：WebSocket 断开重连、OpenCode 超时、用户拒绝、并发排队
- [x] 10.4 保持其他页面正常运行（Workflows、Templates、Permissions 等不受影响）
