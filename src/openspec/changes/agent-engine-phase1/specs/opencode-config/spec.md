## ADDED Requirements

### Requirement: OpenCode system prompt 定义
OpenCode SHALL 拥有一个 system prompt，定义其角色为"A2UI 前端代码生成专家"，专注于金融交易类 UI 开发。system prompt MUST 包含项目技术栈（React 18 + TypeScript + Tailwind CSS）、编码规范（组件命名、文件组织、Tailwind 使用约定）和业务领域知识（EFICC/道合/通用）。

#### Scenario: OpenCode 加载 system prompt
- **WHEN** Python 启动 OpenCode 进程时传入 `--system-prompt` 参数
- **THEN** OpenCode 在后续所有交互中遵循该角色定义和规范约束

### Requirement: 项目上下文文件
OpenCode 工作目录中 SHALL 存在以下上下文文件供扫描：组件清单（`context/components.md`，列出 src/components/ 下所有组件及其用途、Props 接口）、模板文档（`context/templates.md`，列出可用模板及布局说明）、API 契约（`context/apis.md`，列出可用 API 端点和方法）、编码规范（`context/conventions.md`，Tailwind 用法、文件命名、import 顺序）。

#### Scenario: OpenCode 扫描项目上下文
- **WHEN** OpenCode 执行阶段 1 需求分析
- **THEN** OpenCode SHALL 自动读取 context/ 目录下的文件以理解项目结构

### Requirement: 阶段 1 Prompt 模板
MUST 存在阶段 1 的 prompt 模板文件 `prompts/stage1-structure.md`，包含变量占位符 `{{user_requirement}}` 和 `{{business_type}}`。模板 SHALL 指令 OpenCode 分析需求、扫描可用组件/模板、识别业务类型，并输出符合 JSON Schema 的结构化需求。

#### Scenario: Python 填充阶段 1 prompt
- **WHEN** Python 收到用户需求后，读取 stage1-structure.md 模板并替换占位符
- **THEN** 生成的完整 prompt 通过 stdin 发送给 OpenCode 执行

### Requirement: 阶段 3 Prompt 模板
MUST 存在阶段 3 的 prompt 模板文件 `prompts/stage3-match.md`，包含变量占位符 `{{structured_requirement}}` 和 `{{candidate_assets}}`。模板 SHALL 指令 OpenCode 按 5 个维度（功能匹配度、接口匹配度、UI 匹配度、扩展成本、维护风险）逐项评分（0-100），并输出匹配结果 JSON。

#### Scenario: Python 填充阶段 3 prompt
- **WHEN** 阶段 1 完成 + 阶段 2 资产拉取完成后
- **THEN** Python 将结构化需求 JSON 和候选资产 JSON 填充到模板，发送给 OpenCode

### Requirement: 阶段 4 Prompt 模板
MUST 存在阶段 4 的 prompt 模板文件 `prompts/stage4-plan.md`，包含变量占位符 `{{confirmed_requirement}}`、`{{confirmed_matches}}` 和 `{{constraints}}`。模板 SHALL 指令 OpenCode 生成包含步骤（含预估工时）、文件变更清单、依赖、风险（含缓解和备用方案）、前置检查项的实施计划 JSON。

#### Scenario: Python 填充阶段 4 prompt
- **WHEN** 阶段 3 匹配结果得到用户确认后
- **THEN** Python 将确认的需求和匹配结果填充到模板，发送给 OpenCode

### Requirement: 约束规则定义
MUST 存在约束规则文件 `rules/constraints.md`，定义 OpenCode 在代码生成时的硬约束：不可修改公共组件（src/components/layout/）、不可修改路由配置、不可创建数据库表、API 缺失时生成 mock 数据。Phase 1 中约束规则用于阶段 4 计划生成时的参考。

#### Scenario: OpenCode 遵循约束生成计划
- **WHEN** OpenCode 在阶段 4 生成实施计划
- **THEN** OpenCode SHALL 不规划涉及公共组件修改、路由修改、数据库变更的步骤

### Requirement: JSON Schema 输出规范
每个阶段的 prompt 模板 MUST 附带对应的 JSON Schema，定义 OpenCode 输出的精确结构。Python 端 SHALL 在解析 OpenCode 输出后验证 JSON Schema，验证失败时触发重试（最多 1 次）。

#### Scenario: 输出验证通过
- **WHEN** OpenCode 输出符合 JSON Schema 的结构化数据
- **THEN** Python 解析成功，推送到前端展示

#### Scenario: 输出验证失败
- **WHEN** OpenCode 输出不符合 JSON Schema
- **THEN** Python 向 OpenCode 发送验证错误信息并要求重新生成，重试 1 次后仍失败则状态变为 BLOCKED
