import React from "react";

interface RoleListProps {
  roles: { name: string; description: string }[];
  selectedIndex?: number;
  onSelect?: (index: number) => void;
}

const RoleList: React.FC<RoleListProps> = ({ roles, selectedIndex = 0, onSelect }) => {
  return (
    <div className="col-span-3 bg-white border border-outline-variant p-md flex flex-col h-[calc(100vh-160px)]">
      <h3 className="font-bold text-primary mb-md">角色列表</h3>
      <div className="space-y-2 flex-1">
        {roles.map((role, idx) => (
          <div
            key={idx}
            onClick={() => onSelect?.(idx)}
            className={`p-md cursor-pointer transition-all ${
              idx === selectedIndex
                ? "bg-surface-container-low border-l-4 border-primary"
                : "hover:bg-surface-container"
            }`}
          >
            <div className={`font-bold text-[14px] ${idx === selectedIndex ? "text-primary" : ""}`}>
              {role.name}
            </div>
            <div className="text-[11px] opacity-60">{role.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoleList;
