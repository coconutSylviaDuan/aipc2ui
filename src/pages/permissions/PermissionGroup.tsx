import React from "react";

interface PermissionGroupProps {
  moduleName: string;
  defaultChecked?: boolean;
}

const PermissionGroup: React.FC<PermissionGroupProps> = ({ moduleName, defaultChecked = true }) => {
  return (
    <section>
      <div className="flex items-center gap-2 mb-md font-bold text-primary">
        <span className="material-symbols-outlined text-secondary">database</span>
        {moduleName}
      </div>
      <div className="grid grid-cols-4 gap-sm">
        {["VIEW", "EDIT", "AUDIT", "PUBLISH"].map((action) => (
          <label
            key={action}
            className="p-md border border-outline-variant rounded-lg flex flex-col cursor-pointer hover:border-secondary"
          >
            <div className="flex justify-between mb-sm">
              <span className="text-[10px] font-bold">{action}</span>
              <input type="checkbox" defaultChecked={defaultChecked} />
            </div>
            <div className="text-[14px] font-bold">{action}</div>
          </label>
        ))}
      </div>
    </section>
  );
};

export default PermissionGroup;
