# 苍穹AIPC客户端管理 — 设计规范

> 本文档定义系统的控件主题色（Design Tokens）、控件类型规范，作为前端开发与 AI 组件生成的标准参考。

---

## 1. Design Tokens（设计令牌）

### 1.1 色彩系统

#### 主色调

| Token | 色值 | 用途 |
|-------|------|------|
| `primary` | `#0f172a` | 主色（深蓝黑），用于主要文字、重要按钮背景、品牌标识 |
| `on-primary` | `#ffffff` | 主色上的文字颜色 |
| `primary-fixed` | `#dae2fd` | 主色浅色变体，用于背景填充 |
| `on-primary-fixed` | `#131b2e` | 主色浅色变体上的文字 |

#### 次要/强调色

| Token | 色值 | 用途 |
|-------|------|------|
| `secondary` | `#006686` | 强调色（深蓝绿），用于链接、激活状态、辅助操作按钮 |
| `on-secondary` | `#ffffff` | 强调色上的文字颜色 |
| `secondary-container` | `#7ed4fd` | 强调色容器背景，用于标签、徽章 |
| `on-secondary-container` | `#005b78` | 强调色容器上的文字颜色 |

#### 表面色 / 背景色

| Token | 色值 | 用途 |
|-------|------|------|
| `surface` | `#f7f9fb` | 页面主背景色 |
| `on-surface` | `#191c1e` | 表面上的主要文字颜色 |
| `surface-container` | `#eceef0` | 容器背景，用于卡片、面板头部 |
| `surface-container-low` | `#f2f4f6` | 低对比容器背景 |
| `surface-container-high` | `#e6e8ea` | 高对比容器背景（如编辑区顶部栏） |
| `surface-container-lowest` | `#ffffff` | 最浅容器背景（纯白） |

#### 边框色

| Token | 色值 | 用途 |
|-------|------|------|
| `outline` | `#76777d` | 主要边框颜色 |
| `outline-variant` | `#c6c6cd` | 次要边框颜色，分隔线 |

#### 语义色

| Token | 色值 | 用途 |
|-------|------|------|
| `error`（text-error） | `#dc2626` | 错误、卖出方向、买入按钮（红色） |
| `diff-added-bg` | `#ecfdf5` | Diff 新增背景色 |
| `diff-added-text` | `#065f46` | Diff 新增文字色 |
| `diff-removed-bg` | `#fef2f2` | Diff 删除背景色 |
| `diff-removed-text` | `#991b1b` | Diff 删除文字色，带删除线 |

#### 状态标签色

| 状态 | 背景 | 文字 | 用途 |
|------|------|------|------|
| 已发布 | `bg-green-100` | `text-green-700` | 组件状态标签 |
| 测试中 | `bg-yellow-100` | `text-yellow-700` | 组件/风险状态标签 |
| 已下架/已停止 | `bg-gray-100` | `text-gray-600` | 组件状态标签 |
| 已回退 | `bg-orange-100` | `text-orange-700` | 版本回退状态 |
| 中级风险 | `bg-secondary-container` | `text-on-secondary-container` | 审计风险等级标签 |
| STABLE | `bg-blue-100` | `text-blue-800` | 接口规范稳定性标签 |
| LEGACY | `bg-surface-variant` | — | 接口规范遗留标签 |

### 1.2 间距系统

| Token | 值 | 用途 |
|-------|-----|------|
| `sm` | `8px` | 小组件间距、内边距 |
| `md` | `16px` | 常规间距、卡片内边距 |
| `lg` | `24px` | 大间距、栅格外边距 |
| `xl` | `48px` | 超大间距、大段间距 |
| `gutter` | `24px` | 页面级外边距（与 lg 相同） |

### 1.3 圆角系统

| Token | 值 | 用途 |
|-------|-----|------|
| `DEFAULT` / `sm` | `0.125rem`（2px） | 默认圆角、小圆角 |
| `lg` | `0.25rem`（4px） | 大圆角，用于按钮、面板 |
| `xl` | `0.5rem`（8px） | 超大圆角，用于卡片、模态框 |

### 1.4 字体系统

| Token | 字族 | 用途 |
|-------|------|------|
| `sans` | `Inter, sans-serif` | 正文、标题、标签等界面文字 |
| `mono` | `JetBrains Mono, monospace` | 代码、接口路径、数值数据 |

#### 字号规范

| 用途 | 字号 | 字重 | 示例 |
|------|------|------|------|
| 页面标题 (Header) | `18px` | Bold (700) | Header 标题 |
| 主标题 | `20px` / `24px` / `30px` | Bold / Extrabold | 登录页标题、品牌标题 |
| 卡片标题 | `14px` | Bold | 卡片、模块主标题 |
| 正文/标签 | `12px` / `13px` | Normal / Bold | 列表项、表格内容、小标签 |
| 辅助文字 | `10px` / `11px` | Bold (uppercase) | 表单标签、状态标签、表格表头 |
| 代码文字 | `11px` / `12px` / `13px` | Normal / Bold | 代码编辑器、接口路径、数据值 |
| 版权/极次要 | `9px` | Normal | AI 助手提示、极小辅助文字 |

### 1.5 阴影与层级

| 层级 | 样式 | 用途 |
|------|------|------|
| 卡片浅阴影 | `shadow-sm` | 普通卡片、面板 |
| 模态框阴影 | `shadow-2xl` | 模态框、侧边栏弹窗 |
| 玻璃拟态 | `backdrop-filter: blur(12px); background: rgba(255,255,255,0.8)` | 审核中心左侧筛选面板 |

### 1.6 滚动条样式

| 属性 | 值 |
|------|-----|
| 宽度 | `6px` |
| 轨道背景 | `#f1f5f9` |
| 滑块 | `#cbd5e1`，圆角 `3px` |
| 滑块 hover | `#94a3b8` |

---

## 2. 控件类型规范

### 2.1 按钮（Button）

| 类型 | 样式 | 默认状态 | Hover | 禁用 |
|------|------|---------|-------|------|
| **主要按钮** | `bg-primary text-white` `font-bold` | `#0f172a` 背景，白色文字 | `opacity-90` / `hover:bg-slate-800` | — |
| **次要按钮** | `border border-outline-variant bg-white text-on-surface` | 白色背景，灰色边框 | `bg-surface-container` | — |
| **强调按钮** | `bg-secondary text-white` | 深蓝绿背景 | `hover:opacity-80` | — |
| **文字按钮** | `text-primary hover:underline` | 仅文字 | 下划线 | — |
| **危险按钮** | `border border-red-500 text-red-500` | 红色边框 + 文字 | `bg-red-50` | — |
| **图标按钮** | `p-2 text-on-surface-variant hover:text-primary` | 仅图标 | 颜色变为 primary | — |
| **状态按钮** | 带脉冲动画指示器 | — | — | — |

**间距规范**: 主要/次要按钮 `px-4 py-2`（水平 16px，垂直 8px），图标按钮 `p-2`（8px 内边距）。

### 2.2 表单输入（Input）

| 类型 | 样式 | 焦点状态 |
|------|------|---------|
| **文本输入** | `w-full py-2 border-b border-outline-variant focus:outline-none focus:border-primary bg-transparent` | 底部边框变为 primary 色 |
| **带标签输入** | 标签位于左上角小字 `text-[8px] font-bold uppercase`，输入框带 `p-3 pt-4` |
| **搜索输入** | 带占位符提示，右侧可叠加信息（证券名称 + 价格） |
| **复选框** | `rounded-none`（直角），配合 `12px` 标签文字 |

**规范**: 表单标签统一使用 `12px` 字号、大写、粗体、`text-on-surface-variant` 颜色。

### 2.3 下拉选择器（Select）

| 样式 | 说明 |
|------|------|
| `bg-white border border-outline-variant text-[12px] px-3 py-1.5 rounded` | 单行下拉选择 |
| `text-[11px] px-2 py-1 border border-outline-variant rounded` | 紧凑型下拉选择（表格筛选、排序） |
| 多选 `select[multiple]` + `size="1"` | 多选场景类型（配合标签展示） |

### 2.4 表格（Table）

| 区域 | 规范 |
|------|------|
| **表头** | `bg-surface-container` 或 `bg-surface-container-low`，`text-[11px] font-bold uppercase text-on-surface-variant`，左对齐 |
| **表体** | `text-[12px]` / `text-[13px]`，行分割线 `border-b border-outline-variant` |
| **行高** | `py-3 px-lg`（垂直 12px，水平 24px） |
| **当前行高亮** | `bg-secondary/5` |
| **Hover 行** | `hover:bg-surface-container-lowest` |

### 2.5 卡片（Card）

| 类型 | 规范 |
|------|------|
| **普通卡片** | `bg-white border border-outline-variant p-lg` 或 `p-md` |
| **统计卡片** | 带标题（`text-[11px] uppercase font-bold`）、数值（`text-[24px] font-bold`）、趋势指示 |
| **组件项卡片** | `p-sm border border-outline-variant rounded bg-surface-container-lowest`，可拖拽，Hover 时边框变为 secondary |
| **选中态卡片** | `border-secondary bg-secondary/10` |
| **数据卡片** | 网格布局，`col-span-4` 或 `col-span-3` |

### 2.6 标签 / 徽章（Badge / Tag）

| 规范 | 值 |
|------|-----|
| 字号 | `10px` |
| 内边距 | `px-2 py-0.5` |
| 圆角 | `rounded`（2px） |
| 样式 | 背景色 + 文字色组合（见状态标签色） |

### 2.7 模态框（Modal）

| 层级 | 规范 |
|------|------|
| 遮罩层 | `fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm flex items-center justify-center` |
| 内容容器 | `bg-white w-[600px] border border-outline shadow-2xl p-lg` |
| 标题栏 | `font-bold text-[16px]`，右侧关闭图标 |
| 侧边栏弹窗 | `z-[60] bg-white w-[420px] h-[calc(100vh-48px)] border border-outline shadow-2xl`，从右侧滑入 |

### 2.8 导航（Navigation）

| 组件 | 规范 |
|------|------|
| **侧边导航 (SideNav)** | 固定 280px 宽度，全高，右侧 `border-r border-outline-variant` |
| **导航项** | 左侧图标 + 标签文字（14px），激活态 `border-r-2 border-primary` + 加粗 + 浅色背景 |
| **顶部导航 (Header)** | `h-16`，`border-b border-outline-variant`，左侧标题 + 子导航链接，右侧操作区 |
| **面包屑** | `text-[12px]`，用 `chevron_right` 图标分隔，当前项 `font-bold text-primary` |

### 2.9 列表（List）

| 类型 | 规范 |
|------|------|
| **分隔列表** | `divide-y divide-outline-variant` 分割线 |
| **垂直线列表** | `space-y-1` / `space-y-2` / `space-y-3` 间距 |
| **列表项** | 左侧文字 + 右侧辅助信息 + Hover 背景变亮 |

### 2.10 代码编辑器（Code Editor）

| 组件 | 规范 |
|------|------|
| 行号栏 | 宽度 `w-10`，`bg-slate-100`，`text-[11px] text-on-surface-variant/50`，右对齐 |
| 编辑区 | `flex-1`，`mono-font text-[11px] text-secondary leading-[1.5]`，无焦点轮廓，禁止拼写检查 |
| 代码切换 | 按钮组 `text-[11px]`，激活态 `bg-primary text-white`，非激活态 `border border-outline-variant bg-white` |
| 版本历史图标 | `material-symbols-outlined text-[18px] text-primary`，Hover 放大 |

### 2.11 统计 / 指标（Metric）

| 规范 | 值 |
|------|-----|
| 标签 | `text-[11px] opacity-60` / `text-on-surface-variant uppercase font-bold` |
| 数值 | `text-[24px] font-bold`（或 `font-mono font-bold`） |
| 趋势 | `text-[11px] text-green-600 mt-1`（上升趋势） |
| 布局 | 4 列网格（`grid grid-cols-4 gap-lg`） |

### 2.12 工作流画布（Canvas）

| 组件 | 规范 |
|------|------|
| 画布背景 | 网格点阵 `background-image: radial-gradient(#e2e8f0 1px, transparent 1px); background-size: 24px 24px` |
| 节点卡片 | 绝对定位，`bg-white border border-primary shadow-sm rounded-lg p-md`，带类型标识（TRIGGER/LOGIC） |
| SVG 连线 | `stroke="#006686" strokeDasharray="4" strokeWidth="2"` |
| 缩放控制 | 底部 `bg-white border border-outline-variant rounded`，加减按钮 + 百分比文字 |

### 2.13 Diff 对比（Diff View）

| 类型 | 规范 |
|------|------|
| 新增行 | `background-color: #ecfdf5; color: #065f46`，前缀 `+` |
| 删除行 | `background-color: #fef2f2; color: #991b1b; text-decoration: line-through`，前缀 `-` |

### 2.14 加载状态（Loading）

| 组件 | 规范 |
|------|------|
| Spinner | `w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin` |
| 遮罩文字 | `text-[12px] text-on-surface-variant`，描述当前操作（如"正在连接后端推理集群..."） |

---

## 3. Material Symbols 图标使用规范

所有图标使用 `Material Symbols Outlined` 字型（`material-symbols-outlined` 类）。

| CSS 变量 | 默认值 |
|---------|--------|
| `FILL` | `0`（轮廓模式） |
| `wght` | `400` |
| `GRAD` | `0` |
| `opsz` | `24` |

图标尺寸通过 `text-[size]` 控制，常用尺寸：`14px`、`16px`、`18px`、`48px`。

---

## 4. 响应式与布局规范

| 规范 | 值 |
|------|-----|
| 侧边导航宽度 | `280px`（固定） |
| 内容区偏移 | `ml-[280px]` |
| 页面头部高度 | `h-16`（64px） |
| 栅格系统 | `grid grid-cols-12 gap-lg` |
| 内容区域 | `flex-1 overflow-hidden` / `overflow-y-auto` |
| 页面底部内边距 | `p-gutter`（24px） |
