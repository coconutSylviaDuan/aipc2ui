## ADDED Requirements

### Requirement: 阶段状态机
Python 编排层 SHALL 实现包含以下状态的状态机：INIT → GENERATING_SPEC → AWAITING_SPEC_REVIEW → RETRIEVING_ASSETS → MATCHING_ASSETS → AWAITING_MATCH_REVIEW → GENERATING_PLAN → AWAITING_PLAN_REVIEW → GENERATING_TASKS → AWAITING_TASKS_REVIEW。每个状态切换时 MUST 通过 WebSocket 推送 `stage_change` 事件。

#### Scenario: 正常阶段流转
- **WHEN** 用户确认当前阶段的产出
- **THEN** 状态机前进到下一阶段，WebSocket 推送新的阶段名称和时间戳

#### Scenario: 用户拒绝
- **WHEN** 用户点击"拒绝"按钮
- **THEN** 若在 AWAITING_SPEC_REVIEW → 任务 CANCELLED，清理 worktree；若在 AWAITING_MATCH_REVIEW → 返回 RETRIEVING_ASSETS；若在 AWAITING_PLAN_REVIEW → 返回 MATCHING_ASSETS

### Requirement: WebSocket 实时通信
Python 后端 SHALL 提供 WebSocket 端点 `ws://<host>/ws/{task_id}`。每个任务独占一个 WebSocket 连接。推送事件类型 MUST 包含：`stage_change`（阶段切换）、`log`（OpenCode 实时输出流）、`result`（阶段产出物 JSON）、`error`（异常信息）、`progress`（进度百分比）。

#### Scenario: 前端建立 WebSocket 连接
- **WHEN** 用户提交需求并获取 task_id
- **THEN** 前端建立 WebSocket 连接到 `ws://<host>/ws/{task_id}`，开始接收实时事件

#### Scenario: WebSocket 断开重连
- **WHEN** WebSocket 连接意外断开
- **THEN** 前端自动重连（最多 3 次，指数退避），重连成功后调用 GET /api/tasks/{task_id}/state 获取当前状态快照

### Requirement: OpenCode CLI 进程管理
Python 编排层 SHALL 通过 asyncio.subprocess 管理 OpenCode CLI 进程。包含：进程启动（传入 system prompt 和规则文件路径）、stdin 写入 prompt、stdout 流式读取（实时推送日志到 WebSocket）、超时控制（单次调用 120s，asyncio.wait_for）、进程清理（任务完成或失败时 SIGTERM → SIGKILL）。

#### Scenario: OpenCode 正常执行
- **WHEN** Python 通过 stdin 发送 prompt
- **THEN** Python 读取 stdout 直到检测到 `<<<JSON_END>>>` 标记，解析 JSON 输出

#### Scenario: OpenCode 超时
- **WHEN** OpenCode 在 120s 内未返回结果
- **THEN** Python 发送 SIGTERM，重试 1 次（重新 spawn 进程）；仍超时则状态变为 BLOCKED，推送错误信息

#### Scenario: OpenCode 进程僵死
- **WHEN** OpenCode 进程无响应且超时触发
- **THEN** Python 执行 SIGKILL 强制清理，释放信号量，状态变为 BLOCKED

### Requirement: 任务初始化（阶段 0）
当用户提交需求时，Python 后端 SHALL：生成唯一 task_id（格式：`task-{uuid8}`）、获取 asyncio.Semaphore 信号量（max=2）、更新 repo-cache、创建 git worktree（feature/agent-{task_id}）、执行 pnpm install、初始化 spec 目录结构（doc/changes/）、启动 OpenCode 进程并加载记忆。

#### Scenario: 用户提交需求成功
- **WHEN** 用户 POST /api/tasks 提交需求文本
- **THEN** 返回 task_id，前端建立 WebSocket，后端异步执行阶段 0 初始化

#### Scenario: 并发限制触发排队
- **WHEN** 已有 2 个任务在执行
- **THEN** 新任务进入 asyncio.Semaphore 等待队列，前端显示"排队中..."

### Requirement: 修正记忆管理
Python 编排层 SHALL 为每个任务维护 corrections 数组。每次用户提交修正意见时，将修正时间戳、原始意见、修正后结果追加到数组中。修正意见通过 OpenCode stdin 以 `CORRECTION:` 前缀发送（保持同一会话）。corrections 数组 MUST 通过 WebSocket 推送给前端展示。

#### Scenario: 用户提交修正意见
- **WHEN** 用户在阶段 1/3/4 提交修正意见
- **THEN** Python 追加到 corrections 数组，通过 WebSocket 推送修正历史，同时发送 CORRECTION 指令到 OpenCode

#### Scenario: OpenCode 返回修正结果
- **WHEN** OpenCode 基于 CORRECTION 指令重新生成结果
- **THEN** Python 验证新结果，推送更新后的阶段产出物，前端替换旧展示

### Requirement: 阶段 2 资产拉取（mock 模式）
在 Registry API 不可用时，Python SHALL 使用本地 mock 数据：扫描 src/components/ 和 src/templates/ 目录结构，生成候选资产列表（组件名、文件路径、推测用途）。Mock 数据格式 MUST 与未来 Registry API 格式一致，便于后续无缝切换。

#### Scenario: Mock 资产拉取
- **WHEN** 阶段 2 触发且 Registry API 不可用
- **THEN** Python 扫描本地目录生成候选资产 JSON，推送拉取数量统计到前端

### Requirement: 阶段 5 任务清单生成
OpenCode SHALL 基于确认的实施计划生成 Markdown 格式任务清单，每个任务包含：任务 ID、描述、依赖任务、验收标准、涉及文件列表、执行命令（如适用）。Python MUST 将任务清单推送到前端供用户编辑确认。

#### Scenario: 生成任务清单
- **WHEN** 阶段 4 计划得到用户确认
- **THEN** OpenCode 生成任务清单 Markdown，前端展示可编辑的 Markdown 编辑器
