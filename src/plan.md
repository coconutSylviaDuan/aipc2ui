Agent 引擎完整方案工作流
一、总体架构概览
1.1 核心理念
Python 做导演：负责流程编排、状态管理、资源调度、人工门禁

OpenCode 做演员：负责所有 AI 驱动的原子任务（结构化、匹配、生成、修复）

Spec 做剧本：用 Markdown 文件记录需求、计划、任务，可追溯、可版本化

记忆做经验：短期记忆支撑会话内修正，长期记忆积累跨项目经验

1.2 三层架构
层级	组件	职责
展现层	Vue 3 前端	需求输入、实时日志、Spec 审阅、修正交互、结果展示
编排层	Python FastAPI	流程控制、WebSocket 通信、Worktree 管理、信号量控制、API 调用
执行层	OpenCode CLI	需求结构化、资产匹配、计划生成、代码实施、错误修复
规范层	Spec 文件	结构化需求、实施计划、任务清单、版本化文档
记忆层	会话上下文 + 记忆文件	短期记忆（同会话修正）、长期记忆（跨项目经验）
二、完整工作流（11 个阶段）
阶段 0：任务初始化
触发条件：用户在 Web 端提交需求

执行内容：

Python 后台接收需求，生成唯一任务 ID

建立 WebSocket 长连接（实时推送状态）

获取信号量（限制并发数 2），排队等待

进入 repo-cache/ 执行 git fetch 更新主干

通过 git worktree add 创建独立工作区

工作区执行 pnpm install 安装依赖

初始化 Spec 目录结构（doc/changes/）

初始化 OpenCode 会话（加载记忆）

前端反馈："任务已受理，正在排队..." → "工作区已就绪"

阶段 1：需求结构化（含记忆修正循环）
目标：将自然语言需求转为结构化 JSON

执行内容：

OpenCode 在项目上下文中分析需求

扫描 src/components/ 识别已有组件

扫描 src/templates/ 识别已有模板

结合业务类型定义（EFICC/道合/通用）

输出结构化 JSON：

business_type: 业务类型

required_components: 需要的组件列表

required_templates: 需要的模板列表

required_apis: 需要的接口列表

ui_elements: UI 元素清单

confidence: 置信度（0-1）

analysis: 分析依据

如果置信度 < 0.7，前端展示警告

人工确认：

前端展示结构化结果

用户可执行三个操作：

✅ 确认：通过，进入下一阶段

✏️ 修正：输入修正意见（如"盘口改成五档买卖盘"），进入修正循环

❌ 拒绝：取消任务

修正循环（关键机制）：

用户输入修正意见

Python 将该意见存入短期记忆（corrections 数组）

OpenCode 在同一会话中接收修正

OpenCode 基于修正重新生成结构化 JSON

前端展示新的结构化结果

回到"人工确认"步骤（可反复修正）

记忆机制：

短期记忆：同一任务内的修正历史，OpenCode 通过会话上下文保持

显式记忆：Python 端存储 corrections 数组，可追溯每一次修正

长期记忆：任务完成后，将本次"需求类型 + 修正模式"存入长期记忆库，供未来类似需求参考

前端反馈：实时展示结构化结果，显示修正历史列表，等待确认

阶段 2：资产拉取
目标：从 Registry API 获取所有候选资产

执行内容：

根据阶段 1 的 business_type 拉取对应资产

GET /api/components?business_type=EFICC

GET /api/templates?business_type=EFICC

GET /api/contracts?business_type=EFICC

如果业务类型为"通用"，拉取全部资产

统计拉取数量并推送到前端

前端反馈："已拉取 15 个组件、8 个模板、12 个接口"

阶段 3：资产匹配分析
目标：从候选资产中智能匹配最适合的组件/模板/接口

执行内容：

Python 将阶段 1 的结构化需求 + 阶段 2 的候选资产传给 OpenCode

OpenCode 按 5 个维度逐项评分（0-100）：

功能匹配度：资产功能是否覆盖需求

接口匹配度：API 契约是否满足

UI 匹配度：视觉风格是否一致

扩展成本：修改的难易程度

维护风险：复用后是否增加维护负担

输出匹配结果 JSON：

matched_components: 列表（含各维度评分、总分、决策建议）

matched_templates: 列表

matched_apis: 列表

gaps: 缺失分析（类型、描述、严重度、建议）

recommendation: 推荐方案

人工确认：

前端展示匹配结果（评分可视化、方案对比）

用户可执行三个操作：

✅ 确认：接受匹配结果

✏️ 修正：手动调整匹配（如"不要用 A 组件，换 B 组件"）

❌ 拒绝：返回阶段 1 重新结构化

记忆机制：

用户的匹配偏好（如"优先使用组件 X"）可存入长期记忆

未来匹配时，OpenCode 会优先推荐用户偏好的资产

前端反馈：展示匹配评分雷达图、高亮 gaps、推荐方案卡片

阶段 4：生成实施计划（含风险清单）
目标：生成可执行的、带风险预警的实施计划

执行内容：

OpenCode 基于结构化需求 + 匹配结果生成计划

计划包含：

overview: 方案概述

development_steps: 有序步骤列表（含预估工时）

files_to_modify: 需要修改的文件

files_to_create: 需要新建的文件

dependencies: 需要安装的依赖

risks: 风险清单（级别、描述、缓解措施、备用方案）

pre_checks: 前置检查项

estimated_effort: 总预估工时

约束规则（OpenCode 执行时必须遵守）：

不能自动修改公共组件

不能自动创建数据库表

不能修改核心路由配置

API 缺失时只生成 mock 数据

人工确认：

前端展示完整计划（步骤、文件清单、风险预警）

用户可执行三个操作：

✅ 确认：计划通过

✏️ 修正：调整计划（如"跳过步骤 3"或"改用其他方案"）

❌ 拒绝：返回阶段 3 重新匹配

记忆机制：

用户对计划的修改偏好（如"不喜欢生成测试文件"）存入长期记忆

风险经验积累：如果某类风险经常被触发，未来生成计划时自动加强预警

前端反馈：展示计划看板、高亮高风险项、前置检查清单

阶段 5：生成任务清单（Tasks）
目标：将计划拆解为可执行的原子任务

执行内容：

OpenCode 基于计划生成任务清单

每个任务包含：

任务 ID 和描述

依赖任务（必须先完成哪个任务）

验收标准（如何判断完成）

涉及的文件列表

执行命令（如果有）

任务清单为 Markdown 格式，可手动编辑

人工确认：

前端展示任务清单（可编辑的 Markdown）

用户可执行三个操作：

✅ 确认：任务清单通过

✏️ 编辑：直接修改 Markdown 内容

❌ 拒绝：返回阶段 4 重新规划

前端反馈：Markdown 编辑器，支持实时编辑预览

阶段 6：代码实施
目标：按照任务清单生成代码

执行内容：

OpenCode 按顺序执行任务清单

每个任务完成时推送进度

实施方式：

复用：直接引用已有组件（添加 import）

扩展：复制组件并修改（git 保留原文件）

新建：从零创建新组件/模板

OpenCode 自动处理：

文件创建/修改

Import 路径解析

依赖更新（package.json）

输出生成的文件列表

前端反馈：实时显示"正在生成 XXX 文件..."，进度条更新

阶段 7：编译验证与自愈（循环）
目标：验证生成的代码是否能通过编译，失败则自动修复

执行内容：

Python 在工作区执行 npm run build

如果编译成功 → 进入阶段 8

如果编译失败（最多 3 轮）：

捕获错误日志

OpenCode 分析错误原因

OpenCode 生成修复补丁

应用修复

重新编译

如果成功 → 进入阶段 8

如果仍失败 → 重复上述流程

3 轮后仍失败：

状态变为 BLOCKED

推送详细错误日志

等待人工介入

记忆机制：

常见错误模式存入长期记忆（如"组件未导出"）

未来遇到类似错误，OpenCode 直接应用已知修复方案

前端反馈：实时显示编译日志，失败时显示"第 X 次尝试修复"，成功时显示"✅ 编译通过"

阶段 8：代码提交与推送
目标：将工作区代码推送到远程仓库

执行内容：

在工作区执行 git add .

生成规范的 Commit Message：

text
feat(agent): {需求简述}

Task: {task_id}
Business Type: {business_type}
Components: {components_used}
Co-authored-by: Agent
执行 git commit -m "..."

执行 git push origin feature/agent-{task_id}

前端反馈："✅ 代码已推送到 feature/agent-xxx"

阶段 9：清理与归档
目标：释放服务器资源，持久化任务数据

执行内容：

释放信号量（唤醒排队任务）

执行 git worktree remove 删除工作区

调用 A 的 API 持久化任务状态：

POST /api/tasks/{task_id}/state

包含所有阶段数据（结构化需求、匹配结果、计划、文件列表）

可选：调用 A 的 API 创建 Merge Request

POST /api/merge_requests

标题：[Agent] {需求简述}

描述：包含任务详情和 Spec 文件链接

前端反馈：任务完成页面，展示分支名、Commit Hash、文件清单、MR 链接（如果有）

阶段 10：经验沉淀（长期记忆写入）
目标：将本次任务的经验存入长期记忆库

执行内容：

提取本次任务的关键特征：

需求模式（如"股票详情页"）

使用的组件/模板组合

用户修正记录

编译错误修复记录

写入长期记忆库（JSONL/SQLite）：

可通过语义搜索召回

关联到项目/任务 ID

记忆条目示例：

json
{
  "id": "mem-xxx",
  "type": "project_experience",
  "requirement_pattern": "股票详情页 + K线 + 报价",
  "solution": {
    "components": ["kline-hq", "quote-panel"],
    "template": "stock-detail-page"
  },
  "user_corrections": ["盘口改成五档买卖盘"],
  "errors_fixed": ["组件未导出", "import 路径错误"],
  "timestamp": "2026-01-15T10:30:00Z",
  "task_id": "task-xxx"
}
记忆用途：

未来遇到类似需求时，OpenCode 自动检索并应用经验

减少用户修正次数

加快处理速度

阶段 11：全流程完成
状态：COMPLETED

最终输出：

代码分支：feature/agent-{task_id}

Spec 文件：doc/changes/chg-{ref}-spec.md

Plan 文件：doc/changes/chg-{ref}-plan.md

Tasks 文件：doc/changes/chg-{ref}-tasks.md

生成文件清单

编译报告

长期记忆已更新

前端展示：🎉 任务完成页面，展示所有输出物链接

三、核心交互流程
3.1 用户视角的完整交互
text
1. 用户打开 Web 界面
   ↓
2. 输入需求："创建一个支持K线和报价的股票详情页模板"
   ↓
3. 点击"提交"
   ↓
4. 界面显示："任务已受理，正在排队..."
   ↓
5. 界面显示："工作区已准备，正在分析需求..."
   ↓
6. 界面显示结构化需求结果（含置信度）
   ├─ 用户点击"确认" → 继续
   ├─ 用户输入"盘口改成五档买卖盘" → Agent 重新生成 → 展示修改后结果
   └─ 用户点击"拒绝" → 任务取消
   ↓
7. 界面显示："正在拉取资产..."
   ↓
8. 界面显示匹配结果（评分卡片 + gaps）
   ├─ 用户点击"确认" → 继续
   ├─ 用户点击"手动调整" → 修改匹配 → 重新评估
   └─ 用户点击"拒绝" → 返回步骤 6
   ↓
9. 界面显示实施计划（含风险清单）
   ├─ 用户点击"确认" → 继续
   ├─ 用户点击"调整计划" → 修改 → 重新生成
   └─ 用户点击"拒绝" → 返回步骤 8
   ↓
10. 界面显示任务清单（可编辑 Markdown）
    ├─ 用户点击"确认" → 开始实施
    ├─ 用户直接编辑 → 保存 → 开始实施
    └─ 用户点击"拒绝" → 返回步骤 9
    ↓
11. 界面显示实时日志：
    "正在生成组件 kline-hq..."
    "正在生成页面 stock-detail.vue..."
    "正在安装依赖 echarts..."
    ↓
12. 界面显示："正在编译验证..."
    "✅ 编译通过" 或 "❌ 编译失败，第 1 次尝试修复..."
    ↓
13. 界面显示："正在提交代码..."
    "✅ 已推送到 feature/agent-xxx"
    ↓
14. 界面显示："🎉 任务完成！"
    - 分支名
    - 文件清单
    - MR 链接（如果有）
    ↓
15. 用户可查看 Spec/Plan/Tasks 文件
3.2 异常处理流程
异常场景	处理方式
OpenCode 超时（>120s）	重试 1 次，仍失败 → 任务 FAILED，通知人工
编译 3 次修复失败	状态变为 BLOCKED，推送错误日志，等待人工介入
用户拒绝方案	任务 CANCELLED，清理工作区，释放资源
WebSocket 断开	重连 3 次，仍失败 → 后台继续执行，完成后可查询
Registry API 不可用	使用本地缓存的资产数据（上次拉取的结果）
四、状态流转图
text
INIT
  ↓
GENERATING_SPEC
  ↓
AWAITING_SPEC_REVIEW ←→ (用户修正循环)
  ↓ (确认)
RETRIEVING_ASSETS
  ↓
MATCHING_ASSETS
  ↓
AWAITING_MATCH_REVIEW ←→ (用户修正循环)
  ↓ (确认)
GENERATING_PLAN
  ↓
AWAITING_PLAN_REVIEW ←→ (用户修正循环)
  ↓ (确认)
GENERATING_TASKS
  ↓
AWAITING_TASKS_REVIEW ←→ (用户修正循环)
  ↓ (确认)
IMPLEMENTING
  ↓
VALIDATING
  ↓ (失败 & 修复 < 3) REPAIRING → 回到 VALIDATING
  ↓ (失败 & 修复 >= 3) BLOCKED
  ↓ (成功)
PUSHING
  ↓
COMPLETED
  ↓
(任务归档)
五、与 A/C 的协作边界
A（Registry API 提供方）需要提供：
接口	用途
GET /api/components?business_type=xxx	拉取组件列表
GET /api/templates?business_type=xxx	拉取模板列表
GET /api/contracts?business_type=xxx	拉取接口契约列表
POST /api/tasks/{id}/state	持久化任务状态
GET /api/tasks/{id}/state	读取任务状态
POST /api/previews	创建预览 manifest
C（Admin 工作台）需要展示：
字段	来源
当前阶段	阶段 1-11
结构化需求	阶段 1 输出
匹配评分	阶段 3 输出
实施计划	阶段 4 输出
任务清单	阶段 5 输出
生成文件列表	阶段 6 输出
编译报告	阶段 7 输出
分支/Commit	阶段 8 输出
修正历史	Python 端 corrections
日志流	WebSocket 推送
六、关键机制总结
6.1 记忆机制
记忆类型	存储位置	生命周期	用途
短期记忆	OpenCode 会话上下文 + Python corrections	单个任务	支持同任务内连续修正
长期记忆	JSONL/SQLite 文件	跨项目/跨会话	积累经验，加速后续处理
修正追溯	Python corrections 数组	单个任务	展示修正历史，支持回退
场景记忆	OpenCode 自动（通过上下文）	单个会话	OpenCode 记住"刚才说过什么"
6.2 人工门禁
门禁点	前置条件	可执行操作
门禁 1：确认结构化需求	阶段 1 完成	✅确认 / ✏️修正 / ❌拒绝
门禁 2：确认匹配结果	阶段 3 完成	✅确认 / ✏️修正 / ❌拒绝
门禁 3：确认实施计划	阶段 4 完成	✅确认 / ✏️修正 / ❌拒绝
门禁 4：确认任务清单	阶段 5 完成	✅确认 / ✏️编辑 / ❌拒绝
6.3 资源隔离
隔离维度	实现方式
并发控制	asyncio.Semaphore(2)，内存排队
代码隔离	git worktree 独立工作区
进程隔离	每个任务独立的 OpenCode 进程
状态隔离	每个任务独立的 TaskState 对象
6.4 可观测性
观测维度	实现方式
实时日志	WebSocket 推送 OpenCode 输出
阶段进度	WebSocket 推送阶段切换事件
中间结果	每个阶段产出 JSON 推送前端
错误追踪	异常捕获 + 错误日志持久化
任务回溯	A 的 API 持久化完整状态
七、Phase 规划建议
Phase 1（当前阶段）：需求 → 结构化 → 匹配 → 计划
完成阶段 0-4

核心能力：需求理解、资产匹配、计划生成

人工确认：4 个门禁

输出物：Spec/Plan/Tasks 文件

Phase 2（下一阶段）：代码生成 → 验证 → 推送
完成阶段 5-8

核心能力：代码实施、编译验证、自愈修复

人工确认：1 个门禁（任务清单确认）

输出物：可工作代码、编译报告

Phase 3（增强阶段）：记忆 → 归档 → 经验沉淀
完成阶段 9-11

核心能力：长期记忆、经验复用、智能加速

输出物：长期记忆库