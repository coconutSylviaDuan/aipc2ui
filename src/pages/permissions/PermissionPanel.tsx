import React from "react";
import PermissionGroup from "./PermissionGroup";

const PermissionPanel: React.FC = () => {
  return (
    <div className="col-span-9 bg-white border border-outline-variant p-lg flex flex-col min-h-[600px]">
      <div className="flex justify-between items-center border-b border-outline-variant pb-md mb-lg">
        <div>
          <h3 className="font-bold text-[18px]">权限分配: 超级管理员</h3>
          <p className="text-[14px] opacity-60">定义该角色的细粒度操作权限</p>
        </div>
        <button className="bg-primary text-white px-lg py-2 rounded">保存修改</button>
      </div>
      <div className="space-y-8">
        <PermissionGroup moduleName="系统规格管理" />
        <PermissionGroup moduleName="AI 实验室" />
        <PermissionGroup moduleName="工作流引擎" />
      </div>
    </div>
  );
};

export default PermissionPanel;
