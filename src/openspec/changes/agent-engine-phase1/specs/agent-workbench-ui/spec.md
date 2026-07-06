## ADDED Requirements

### Requirement: 需求输入与提交
AIStudio 页面 SHALL 提供需求输入区域，用户输入自然语言需求描述（如"创建支持K线和报价的股票详情页"）并点击提交。提交后 MUST 调用 POST /api/tasks 获取 task_id，建立 WebSocket 连接，并显示排队/初始化状态。

#### Scenario: 用户提交需求
- **WHEN** 用户输入需求文本并点击"生成"按钮
- **THEN** 前端调用 POST /api/tasks，获取 task_id，建立 WebSocket，显示阶段进度指示器

#### Scenario: 需求为空
- **WHEN** 需求输入框为空时点击提交
- **THEN** 提交按钮保持 disabled 状态，不发送请求

### Requirement: 阶段进度指示器
前端 SHALL 展示阶段进度指示器，显示 Phase 1 所有阶段（0-5）及其当前状态：completed（已完成）、active（进行中，含加载动画）、pending（待执行）、blocked（阻塞）。当前阶段名称和描述 MUST 实时更新。

#### Scenario: 阶段自动推进
- **WHEN** WebSocket 收到 `stage_change` 事件
- **THEN** 进度指示器更新当前阶段高亮，已完成阶段显示勾选图标

### Requirement: 结构化需求展示（阶段 1）
阶段 1 完成后，前端 SHALL 展示结构化需求卡片，包含：业务类型标签（EFICC/道合/通用）、所需组件列表（含是否可复用标识）、所需模板列表、所需 API 列表、置信度进度条（绿色 >= 70%，黄色 < 70%）、分析依据文本。

#### Scenario: 展示结构化需求
- **WHEN** WebSocket 收到阶段 1 的 result 事件
- **THEN** 渲染 StructuredRequirementCard 组件，显示所有字段

### Requirement: 匹配评分展示（阶段 3）
阶段 3 完成后，前端 SHALL 展示资产匹配结果，包含：每个匹配项的名称和综合评分、5 维度雷达图（Recharts RadarChart）、决策标签（use/extend/create）、缺失分析（Gaps）列表（含严重度标识 high/medium/low 颜色）、推荐方案汇总卡片。

#### Scenario: 展示匹配结果
- **WHEN** WebSocket 收到阶段 3 的 result 事件
- **THEN** 渲染 MatchResultPanel，雷达图显示每个匹配项的 5 维度评分

#### Scenario: 雷达图交互
- **WHEN** 用户 hover 雷达图上的数据点
- **THEN** 显示该维度的具体评分和简要说明 tooltip

### Requirement: 实施计划展示（阶段 4）
阶段 4 完成后，前端 SHALL 展示实施计划看板，包含：方案概述文本、有序步骤卡片列表（含预估工时和涉及文件）、文件变更清单（新增/修改用不同颜色和图标区分）、依赖安装列表、风险卡片列表（含风险级别颜色、描述、缓解措施、备用方案）、前置检查清单、总预估工时。

#### Scenario: 展示实施计划
- **WHEN** WebSocket 收到阶段 4 的 result 事件
- **THEN** 渲染 PlanBoard 组件，各子区域展示对应数据

### Requirement: 任务清单编辑（阶段 5）
阶段 5 完成后，前端 SHALL 展示可编辑的 Markdown 任务清单编辑器。用户可直接编辑 Markdown 文本。提供"确认"和"拒绝"按钮。编辑后的内容 MUST 通过 WebSocket 或 API 回传给 Python。

#### Scenario: 用户编辑任务清单
- **WHEN** 用户在 Markdown 编辑器中修改文本
- **THEN** 本地 state 实时更新，点击"确认"后将修改后的内容发送到后端

### Requirement: 修正循环交互
前端 SHALL 提供统一的修正交互组件（CorrectionPanel），复用于阶段 1/3/4。组件包含：修正历史时间线列表（显示每次修正的时间戳和内容）、修正意见输入框、"提交修正"按钮。"提交修正"时 MUST 通过 WebSocket 发送 `correction` 事件，携带修正意见文本和当前阶段标识。

#### Scenario: 用户提交修正
- **WHEN** 用户在修正输入框中输入意见并点击"提交修正"
- **THEN** 前端发送 WebSocket correction 事件，显示 loading 状态，等待新结果

#### Scenario: 展示修正结果
- **WHEN** WebSocket 收到修正后的新 result 事件
- **THEN** 前端替换当前阶段展示内容，修正历史列表追加新条目

### Requirement: 门禁操作（确认/拒绝）
每个门禁阶段（1/3/4/5），前端 SHALL 提供三个操作按钮：确认（✅ 发送 confirm 事件，推进到下一阶段）、修正（✏️ 展开修正面板）、拒绝（❌ 发送 reject 事件）。拒绝后根据 plan.md 状态流转规则回退到对应阶段或取消任务。

#### Scenario: 用户确认阶段产出
- **WHEN** 用户点击"确认"按钮
- **THEN** 前端发送 WebSocket confirm 事件，阶段推进，清除当前阶段展示，显示下一阶段 loading

#### Scenario: 用户拒绝阶段产出
- **WHEN** 用户点击"拒绝"按钮
- **THEN** 弹出确认对话框，确认后发送 reject 事件，按规则回退或取消

### Requirement: 实时日志流
前端 SHALL 在底部面板展示实时日志流，接收 WebSocket 的 `log` 事件并追加显示。日志条目 MUST 包含时间戳和内容。日志面板支持自动滚动到最新条目和手动展开/折叠。

#### Scenario: 接收实时日志
- **WHEN** WebSocket 推送 `log` 事件
- **THEN** 日志面板追加新条目，自动滚动到底部

### Requirement: 连接状态指示器
前端 SHALL 在页面上显示 WebSocket 连接状态指示灯：绿色（connected）、黄色（connecting/reconnecting）、红色（disconnected）。断开时显示重连倒计时或"点击重试"按钮。

#### Scenario: 连接断开
- **WHEN** WebSocket 连接断开且自动重连失败
- **THEN** 指示灯变红，显示"连接已断开，点击重试"按钮

### Requirement: Zustand Store 架构
前端 SHALL 使用 Zustand 管理全局任务状态，store 包含：task_id、stage（当前阶段）、stage_history（阶段切换记录）、requirement（结构化需求）、match_result（匹配结果）、plan（实施计划）、tasks_markdown（任务清单 Markdown）、corrections（修正历史）、logs（日志条目列表）、ws_status（WebSocket 连接状态）、error（错误信息）。

#### Scenario: Store 随 WebSocket 事件更新
- **WHEN** WebSocket 推送任意事件
- **THEN** wsService 解析事件类型，调用对应的 store action 更新状态

### Requirement: API 层封装
前端 SHALL 封装 HTTP API 层（services/api.ts），提供：createTask(requirement: string) → task_id、getTaskState(task_id: string) → TaskStateSnapshot。SHALL 封装 WebSocket 层（services/ws.ts），提供：connect(task_id) → void、send(event_type, payload) → void、on(event_type, callback) → unsubscribe、close() → void。

#### Scenario: API 层错误处理
- **WHEN** HTTP 请求失败（非 2xx）
- **THEN** api.ts 抛出统一的 ApiError（含 statusCode 和 message），调用方 catch 后展示错误提示
