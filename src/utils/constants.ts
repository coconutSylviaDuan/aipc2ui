// Route path constants
export const ROUTES = {
  LOGIN: "/",
  STUDIO: "/studio",
  SPECIFICATIONS: "/specifications",
  WORKFLOWS: "/workflows",
  TEMPLATES: "/templates",
  PUBLISH: "/publish",
  PERMISSIONS: "/permissions",
  LOGS: "/logs",
  AUDIT: "/audit",
  SETTINGS: "/settings",
} as const;

export const NAV_ITEMS = [
  { path: ROUTES.STUDIO, icon: "psychology", label: "智能工作室" },
  { path: ROUTES.SPECIFICATIONS, icon: "settings_input_component", label: "接口规范治理" },
  { path: ROUTES.WORKFLOWS, icon: "account_tree", label: "接口可视化工作流" },
  { path: ROUTES.TEMPLATES, icon: "dashboard_customize", label: "模板制品库" },
  { path: ROUTES.PUBLISH, icon: "rocket_launch", label: "发布管理" },
  { path: ROUTES.PERMISSIONS, icon: "admin_panel_settings", label: "权限管理" },
  { path: ROUTES.LOGS, icon: "list_alt", label: "日志记录" },
  { path: ROUTES.AUDIT, icon: "policy", label: "审计合规" },
] as const;

export const STATUS_OPTIONS = ["全部", "已发布", "测试中", "已下架"] as const;
