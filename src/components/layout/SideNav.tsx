import React from "react";

interface SideNavProps {
  navItems: { path: string; icon: string; label: string }[];
  activePath: string;
  onNavigate: (path: string) => void;
}

const SideNav: React.FC<SideNavProps> = ({ navItems, activePath, onNavigate }) => {
  return (
    <aside className="w-[280px] h-screen fixed left-0 top-0 flex flex-col py-lg px-md border-r border-outline-variant bg-surface z-50">
      <div className="mb-xl px-sm">
        <h1 className="text-[20px] font-extrabold text-primary tracking-tight">苍穹AIPC客户端管理</h1>
        <p className="text-[12px] text-on-surface-variant opacity-60">Middleware Admin</p>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => onNavigate(item.path)}
            className={`w-full flex items-center gap-3 px-sm py-2 transition-colors duration-150 text-left ${
              activePath === item.path
                ? "text-primary font-bold border-r-2 border-primary bg-surface-container-low"
                : "text-on-surface-variant hover:bg-surface-container group"
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-[14px]">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto border-t border-outline-variant pt-lg space-y-1">
        <button
          onClick={() => onNavigate("/settings")}
          className="w-full flex items-center gap-3 px-sm py-2 text-on-surface-variant hover:bg-surface-container transition-colors text-left"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[14px]">设置</span>
        </button>
        <div className="mt-4 px-sm py-3 bg-primary text-white rounded flex items-center justify-between cursor-pointer active:scale-95 duration-150">
          <span className="text-[12px] font-bold">系统状态</span>
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
        </div>
      </div>
    </aside>
  );
};

export default SideNav;
