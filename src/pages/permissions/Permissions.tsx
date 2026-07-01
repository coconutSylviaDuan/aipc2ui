import React from "react";
import Header from "../../components/layout/Header";
import RoleList from "./RoleList";
import PermissionPanel from "./PermissionPanel";

const roles = [
  { name: "超级管理员", description: "系统全权限访问" },
  { name: "策略分析师", description: "查看规格、运行 AI" },
];

const Permissions: React.FC = () => {
  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="角色权限配置" />
      <main className="p-gutter bg-surface overflow-y-auto">
        <div className="grid grid-cols-12 gap-lg">
          <RoleList roles={roles} />
          <PermissionPanel />
        </div>
      </main>
    </div>
  );
};

export default Permissions;
