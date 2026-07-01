import React from "react";
import { MemoryRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import SideNav from "./components/layout/SideNav";
import LoginPage from "./pages/login/LoginPage";
import AIStudio from "./pages/studio/AIStudio";
import Specifications from "./pages/specifications/Specifications";
import Workflows from "./pages/workflows/Workflows";
import Templates from "./pages/templates/Templates";
import PublishManagement from "./pages/publish/PublishManagement";
import Permissions from "./pages/permissions/Permissions";
import Logs from "./pages/logs/Logs";
import Audit from "./pages/audit/Audit";
import Settings from "./pages/settings/Settings";

const navItems = [
  { path: "/studio", icon: "psychology", label: "智能工作室" },
  { path: "/specifications", icon: "settings_input_component", label: "接口规范治理" },
  { path: "/workflows", icon: "account_tree", label: "接口可视化工作流" },
  { path: "/templates", icon: "dashboard_customize", label: "模板制品库" },
  { path: "/publish", icon: "rocket_launch", label: "发布管理" },
  { path: "/permissions", icon: "admin_panel_settings", label: "权限管理" },
  { path: "/logs", icon: "list_alt", label: "日志记录" },
  { path: "/audit", icon: "policy", label: "审计合规" },
];

const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex">
      <SideNav
        navItems={navItems}
        activePath={location.pathname}
        onNavigate={(path) => navigate(path)}
      />
      <Routes>
        <Route path="/studio" element={<AIStudio />} />
        <Route path="/specifications" element={<Specifications />} />
        <Route path="/workflows" element={<Workflows />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/publish" element={<PublishManagement />} />
        <Route path="/permissions" element={<Permissions />} />
        <Route path="/logs" element={<Logs />} />
        <Route path="/audit" element={<Audit />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/*" element={<AIStudio />} />
      </Routes>
    </div>
  );
};

const LoginRedirect: React.FC = () => {
  const navigate = useNavigate();
  return <LoginPage onLoginSuccess={() => navigate("/studio")} />;
};

const App: React.FC = () => {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<LoginRedirect />} />
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </MemoryRouter>
  );
};

export default App;
