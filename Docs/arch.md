# 苍穹AIPC客户端管理 — 架构与代码目录功能说明

> 本文档描述项目的目录结构、组件树、各模块组件拆分的说明，以及每个组件的职责。

---

## 1. 项目目录结构

```
src/
├── components/                # 公共组件
│   ├── layout/                # 布局组件
│   │   ├── SideNav.tsx        # 侧边导航栏（280px 固定宽度）
│   │   ├── Header.tsx         # 顶部导航栏（h-16）
│   │   └── AppLayout.tsx      # 主布局容器（SideNav + Header + Content）
│   ├── ui/                    # 通用 UI 组件
│   │   ├── Button.tsx         # 按钮组件（主要/次要/强调/危险/图标）
│   │   ├── Modal.tsx          # 模态框组件
│   │   ├── Tag.tsx            # 标签/徽章组件（状态标签）
│   │   ├── StatCard.tsx       # 统计卡片组件
│   │   ├── CodeEditor.tsx     # 代码编辑器组件（行号 + 编辑区）
│   │   ├── VersionHistory.tsx # 版本历史侧边栏组件
│   │   ├── DiffView.tsx       # Diff 对比组件
│   │   ├── LoadingSpinner.tsx # 加载 Spinner 组件
│   │   └── Breadcrumb.tsx     # 面包屑导航组件
│   └── widgets/               # 业务级通用组件
│       ├── ComponentCard.tsx  # 可拖拽窗格/组件卡片
│       ├── PromptTemplateList.tsx  # 提示词模板列表
│       ├── ComponentList.tsx  # 组件功能列表（发布管理用）
│       ├── VersionTable.tsx   # 版本管理表格
│       ├── PushTaskCard.tsx   # 定向推送任务卡片
│       ├── ChartBar.tsx       # 柱状图统计组件
│       ├── WorkflowCanvas.tsx # 工作流画布组件
│       └── CanvasNode.tsx     # 画布节点卡片
│
├── pages/                     # 页面组件（一级菜单）
│   ├── login/
│   │   ├── LoginPage.tsx          # 系统登录页面
│   │   ├── LoginForm.tsx          # 登录表单组件
│   │   └── LoginSidebar.tsx       # 登录页左侧信息面板
│   │
│   ├── studio/
│   │   ├── AIStudio.tsx           # 智能工作室页面
│   │   ├── TemplateInfo.tsx       # 模板基本信息编辑
│   │   ├── PaneList.tsx           # 窗格组件清单
│   │   ├── PromptFactory.tsx      # 提示词工厂（面包屑 + 场景选择）
│   │   ├── CodePanel.tsx          # TSX 代码编辑器 + 预览切换
│   │   ├── PreviewPanel.tsx       # Web 组件实时预览
│   │   ├── PromptEditor.tsx       # 界面提示词编辑器
│   │   ├── SpecSelector.tsx       # 接口/规范关联选择器
│   │   └── ActionBar.tsx          # 操作按钮栏（生成测试 + 发布）
│   │
│   ├── specifications/
│   │   ├── Specifications.tsx     # 接口规范治理页面
│   │   ├── ApiDirectory.tsx       # 接口目录列表
│   │   ├── ApiDocViewer.tsx       # 接口文档（MD）查看器
│   │   ├── SchemaViewer.tsx       # Schema 定义视图
│   │   └── AiWhitelist.tsx        # AI 访问白名单控制
│   │
│   ├── workflows/
│   │   ├── Workflows.tsx           # 接口可视化工作流页面
│   │   ├── NodePalette.tsx         # 可用接口节点面板
│   │   └── CanvasControls.tsx      # 画布缩放控制
│   │
│   ├── templates/
│   │   ├── Templates.tsx           # 模板制品库页面
│   │   ├── TemplateInfo.tsx        # 模板基本信息编辑
│   │   ├── PaneConfigList.tsx      # 窗格组件清单配置
│   │   └── LayoutPreview.tsx       # 布局预览网格
│   │
│   ├── publish/
│   │   ├── PublishManagement.tsx   # 发布管理页面
│   │   ├── ComponentSidebar.tsx    # 组件功能列表侧边栏
│   │   ├── FilterBar.tsx           # 快速筛选栏
│   │   ├── ComponentDetail.tsx     # 组件详情区
│   │   ├── StatsOverview.tsx       # 数据统计卡片区
│   │   ├── VersionManager.tsx      # 版本管理与回退区
│   │   ├── PushManagement.tsx      # 定向客户推送管理
│   │   └── CallChart.tsx           # 调用次数统计图表
│   │
│   ├── permissions/
│   │   ├── Permissions.tsx         # 权限管理页面
│   │   ├── RoleList.tsx            # 角色列表
│   │   ├── PermissionPanel.tsx     # 权限分配面板
│   │   └── PermissionGroup.tsx     # 模块权限分组（含 VIEW/EDIT/AUDIT/PUBLISH）
│   │
│   ├── logs/
│   │   ├── Logs.tsx                # 日志记录页面
│   │   ├── SystemMonitor.tsx       # 系统监控指标区
│   │   └── AuditLogTable.tsx       # 审计日志表格 + 导出
│   │
│   ├── audit/
│   │   ├── Audit.tsx               # 审计合规页面
│   │   ├── FilterSidebar.tsx       # 状态筛选侧边栏
│   │   └── AuditItem.tsx           # 审核条目卡片（Diff + 操作）
│   │
│   └── settings/
│       └── Settings.tsx            # 设置页面
│
├── stores/                    # 状态管理（预留）
│   └── index.ts
│
├── types/                     # TypeScript 类型定义
│   ├── component.ts           # 组件/模板相关类型
│   ├── api.ts                 # API 接口相关类型
│   ├── workflow.ts            # 工作流相关类型
│   ├── publish.ts             # 发布管理相关类型
│   └── permission.ts          # 权限相关类型
│
├── utils/                     # 工具函数
│   ├── constants.ts           # 常量定义（路由、状态枚举等）
│   └── helpers.ts             # 通用辅助函数
│
├── hooks/                     # 自定义 Hooks
│   ├── useAuth.ts             # 登录认证 Hook
│   └── useVersionHistory.ts   # 版本历史 Hook
│
├── App.tsx                    # 应用入口（Router 配置）
└── main.tsx                   # 应用挂载点
```

---

## 2. 组件树结构

```
<App>                                          ← App.tsx
  <MemoryRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/*" element={
        <AppLayout>                             ← components/layout/AppLayout.tsx
          <SideNav />                           ← components/layout/SideNav.tsx
          <Header />                            ← components/layout/Header.tsx
          <Routes>
            <Route path="/studio"         element={<AIStudio />} />
            <Route path="/specifications"  element={<Specifications />} />
            <Route path="/workflows"      element={<Workflows />} />
            <Route path="/templates"      element={<Templates />} />
            <Route path="/publish"        element={<PublishManagement />} />
            <Route path="/permissions"    element={<Permissions />} />
            <Route path="/logs"           element={<Logs />} />
            <Route path="/audit"          element={<Audit />} />
            <Route path="/settings"       element={<Settings />} />
          </Routes>
        </AppLayout>
      } />
    </Routes>
  </MemoryRouter>
</App>
```

---

## 3. 一级菜单与页面组件映射

| 菜单 | 路由 | 页面组件 | 路径 |
|------|------|---------|------|
| 智能工作室 | `/studio` | `AIStudio` | `src/pages/studio/AIStudio.tsx` |
| 接口规范治理 | `/specifications` | `Specifications` | `src/pages/specifications/Specifications.tsx` |
| 接口可视化工作流 | `/workflows` | `Workflows` | `src/pages/workflows/Workflows.tsx` |
| 模板制品库 | `/templates` | `Templates` | `src/pages/templates/Templates.tsx` |
| 发布管理 | `/publish` | `PublishManagement` | `src/pages/publish/PublishManagement.tsx` |
| 权限管理 | `/permissions` | `Permissions` | `src/pages/permissions/Permissions.tsx` |
| 日志记录 | `/logs` | `Logs` | `src/pages/logs/Logs.tsx` |
| 审计合规 | `/audit` | `Audit` | `src/pages/audit/Audit.tsx` |
| 设置 | `/settings` | `Settings` | `src/pages/settings/Settings.tsx` |
| 系统登录 | `/` | `LoginPage` | `src/pages/login/LoginPage.tsx` |

---

## 4. 各页面组件拆分说明

### 4.1 LoginPage — 系统登录

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `LoginPage` | `LoginPage.tsx` | 页面容器，组装表单和信息面板 |
| `LoginForm` | `LoginForm.tsx` | 账号/密码表单、提交按钮、记住设备复选框、加载/成功状态 |
| `LoginSidebar` | `LoginSidebar.tsx` | 左侧品牌信息、加密状态、节点状态、合规信息卡片 |

### 4.2 AIStudio — 智能工作室

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `AIStudio` | `AIStudio.tsx` | 页面容器，布局编排 |
| `TemplateInfo` | `TemplateInfo.tsx` | 模板名称输入框 |
| `PaneList` | `PaneList.tsx` | 窗格组件清单列表，支持添加和设置操作 |
| `PromptTemplateList` | `../../widgets/PromptTemplateList.tsx` | 提示词模板列表，支持新建和切换当前模板 |
| `PromptFactory` | `PromptFactory.tsx` | 面包屑导航 + 场景类型下拉选择器 |
| `CodePanel` | `CodePanel.tsx` | TSX 代码编辑区（行号 + 文本编辑）+ 代码/预览切换按钮 + 版本历史入口 |
| `PreviewPanel` | `PreviewPanel.tsx` | 组件 Web 实时预览渲染区 |
| `PromptEditor` | `PromptEditor.tsx` | 界面提示词 Markdown 编辑器 |
| `SpecSelector` | `SpecSelector.tsx` | 接口工作流 + SPEC 规范多选关联 |
| `ActionBar` | `ActionBar.tsx` | "生成组件 & 自动测试" 和 "发布到版本库" 操作按钮 |

### 4.3 Specifications — 接口规范治理

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `Specifications` | `Specifications.tsx` | 页面容器 |
| `ApiDirectory` | `ApiDirectory.tsx` | 接口目录列表，含筛选、接口项选择和状态标识 |
| `ApiDocViewer` | `ApiDocViewer.tsx` | 选中接口的 Markdown 文档展示（文档/Schema tab 切换） |
| `SchemaViewer` | `SchemaViewer.tsx` | 接口 Schema 结构表格（请求/响应参数字段） |
| `AiWhitelist` | `AiWhitelist.tsx` | AI 访问白名单开关 + 已授权模型列表 |

### 4.4 Workflows — 接口可视化工作流

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `Workflows` | `Workflows.tsx` | 页面容器 |
| `NodePalette` | `NodePalette.tsx` | 左侧可用接口节点面板，支持拖拽 |
| `WorkflowCanvas` | `../../widgets/WorkflowCanvas.tsx` | 网格点阵画布，管理节点位置和 SVG 连线 |
| `CanvasNode` | `../../widgets/CanvasNode.tsx` | 单个画布节点卡片（TRIGGER / LOGIC） |
| `CanvasControls` | `CanvasControls.tsx` | 画布底部缩放控制 |

### 4.5 Templates — 模板制品库

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `Templates` | `Templates.tsx` | 页面容器 |
| `TemplateInfo` | `TemplateInfo.tsx` | 模板名称输入 |
| `PaneConfigList` | `PaneConfigList.tsx` | 窗格组件清单 + 添加/配置按钮 |
| `LayoutPreview` | `LayoutPreview.tsx` | 12 列网格布局预览，含 K 线窗格和订单簿深度窗格 |

### 4.6 PublishManagement — 发布管理

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `PublishManagement` | `PublishManagement.tsx` | 页面容器 |
| `ComponentSidebar` | `ComponentSidebar.tsx` | 左侧组件功能列表 + 新建按钮 |
| `FilterBar` | `FilterBar.tsx` | 快速筛选（全部/已发布/测试中/已下架） |
| `ComponentDetail` | `ComponentDetail.tsx` | 选中组件的详情信息 + 操作按钮 |
| `StatsOverview` | `StatsOverview.tsx` | 4 个统计卡片（总调用、今日、成功率、覆盖客户） |
| `VersionManager` | `VersionManager.tsx` | 版本管理表格 + 排序 + 回退操作 |
| `PushManagement` | `PushManagement.tsx` | 定向客户推送任务卡片列表 + 新建推送 |
| `CallChart` | `CallChart.tsx` | 近 7 天调用次数柱状图 + 时间范围切换 + 统计指标 |

### 4.7 Permissions — 权限管理

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `Permissions` | `Permissions.tsx` | 页面容器 |
| `RoleList` | `RoleList.tsx` | 左侧角色列表，支持切换查看 |
| `PermissionPanel` | `PermissionPanel.tsx` | 右侧权限分配面板 |
| `PermissionGroup` | `PermissionGroup.tsx` | 单个模块的权限网格（VIEW/EDIT/AUDIT/PUBLISH 四个复选框） |

### 4.8 Logs — 日志记录

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `Logs` | `Logs.tsx` | 页面容器 |
| `SystemMonitor` | `SystemMonitor.tsx` | 4 个系统监控指标卡片（CPU、内存、连接、磁盘） |
| `AuditLogTable` | `AuditLogTable.tsx` | 审计日志表格 + CSV 导出按钮 |

### 4.9 Audit — 审计合规

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `Audit` | `Audit.tsx` | 页面容器 |
| `FilterSidebar` | `FilterSidebar.tsx` | 左侧状态筛选（待审核/已通过） |
| `AuditItem` | `AuditItem.tsx` | 单个审核条目卡片（变更概要、风险等级、Diff 对比、通过/拒绝按钮） |

### 4.10 Settings — 设置

| 组件 | 文件名 | 职责 |
|------|--------|------|
| `Settings` | `Settings.tsx` | 设置页面（预留） |

---

## 5. 公共组件说明

### 5.1 布局组件（`components/layout/`）

| 组件 | 职责 |
|------|------|
| `SideNav.tsx` | 固定 280px 左侧导航栏，包含品牌标识、8 个主菜单项（含图标和标签）、底部设置入口和系统状态指示器 |
| `Header.tsx` | 顶部导航栏，包含页面标题、上下文子导航、操作按钮（"立即使用 AI 新建组件"）、通知/用户图标 |
| `AppLayout.tsx` | 主布局容器，组合 SideNav + Header + 内容区（`<Routes>`），设置 `ml-[280px]` 偏移 |

### 5.2 通用 UI 组件（`components/ui/`）

| 组件 | 职责 |
|------|------|
| `Button.tsx` | 封装所有按钮变体（primary/secondary/danger/icon），支持 `loading` 和 `success` 状态 |
| `Modal.tsx` | 模态框组件，含遮罩层、内容容器、关闭按钮 |
| `Tag.tsx` | 状态标签，根据 status 属性自动匹配颜色（已发布/测试中/已下架/STABLE/LEGACY 等） |
| `StatCard.tsx` | 统计卡片，含标签、数值、趋势指示 |
| `CodeEditor.tsx` | 带行号 + 文本区域的代码编辑器 |
| `VersionHistory.tsx` | 右侧滑出版本历史侧边栏，含版本列表 + 新建版本按钮 |
| `DiffView.tsx` | Diff 对比组件，渲染新增（绿色）/ 删除（红色删除线）行 |
| `LoadingSpinner.tsx` | 加载动画 + 文字提示 |
| `Breadcrumb.tsx` | 面包屑导航组件 |

### 5.3 业务组件（`components/widgets/`）

| 组件 | 职责 |
|------|------|
| `ComponentCard.tsx` | 可拖拽的窗格/组件卡片，Hover 时边框高亮 |
| `PromptTemplateList.tsx` | 提示词模板列表，支持选中切换、新建模板 |
| `ComponentList.tsx` | 发布管理的组件功能列表，含状态标签和调用次数 |
| `VersionTable.tsx` | 版本管理表格，含排序、版本行高亮、预览/回退操作 |
| `PushTaskCard.tsx` | 定向推送任务卡片，含目标客户数、推送版本、状态、操作按钮 |
| `ChartBar.tsx` | 柱状图组件，含日期标签和数值标签 |
| `WorkflowCanvas.tsx` | 工作流画布，管理节点位置和连线 |
| `CanvasNode.tsx` | 画布上的节点卡片 |

---

## 6. 数据流说明

```
用户操作 → 页面组件（pages/）
                ↓
         业务组件（widgets/） → 状态管理（stores/） → API 调用（预留）
                ↓
         通用 UI 组件（ui/） → 纯展示/交互
                ↓
         布局组件（layout/） → 页面框架
```

- **页面组件** 负责组装子组件、管理页面级状态、处理路由参数
- **Widgets 组件** 负责业务逻辑组合，可同时引用 UI 组件和通用组件
- **UI 组件** 为纯展示/交互组件，无业务逻辑，通过 props 驱动
- **Stores** 预留状态管理层，后续可使用 Zustand / Jotai 等轻量状态管理库
- **Types** 集中管理 TypeScript 接口定义，确保跨组件类型一致

---

## 7. 路由配置

路由定义在 `src/App.tsx` 中，使用 `react-router-dom` 的 `MemoryRouter`：

| 路径 | 页面 | 备注 |
|------|------|------|
| `/` | `LoginPage` | 首页，登录后跳转 `/studio` |
| `/studio` | `AIStudio` | 智能工作室 |
| `/specifications` | `Specifications` | 接口规范治理 |
| `/workflows` | `Workflows` | 接口可视化工作流 |
| `/templates` | `Templates` | 模板制品库 |
| `/publish` | `PublishManagement` | 发布管理 |
| `/permissions` | `Permissions` | 权限管理 |
| `/logs` | `Logs` | 日志记录 |
| `/audit` | `Audit` | 审计合规 |
| `/settings` | `Settings` | 设置 |
