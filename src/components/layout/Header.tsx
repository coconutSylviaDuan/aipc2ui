import React from "react";

interface HeaderProps {
  title: string;
  showNewWorkflow?: boolean;
  onNewWorkflow?: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, showNewWorkflow = true, onNewWorkflow }) => {
  return (
    <header className="h-16 w-full flex justify-between items-center px-gutter border-b border-outline-variant bg-surface sticky top-0 z-40">
      <div className="flex items-center gap-gutter">
        <span className="text-[18px] font-bold text-primary">{title}</span>
        <div className="h-8 w-[1px] bg-outline-variant"></div>
        <nav className="flex gap-md">
          <span className="text-[12px] font-semibold text-primary border-b-2 border-primary pb-1 cursor-pointer">总览</span>
          <span className="text-[12px] font-semibold text-on-surface-variant hover:text-primary transition-all cursor-pointer">模板制品库</span>
        </nav>
      </div>
      <div className="flex items-center gap-md">
        {showNewWorkflow && (
          <button
            onClick={onNewWorkflow}
            className="bg-primary text-white px-4 py-2 text-[12px] font-bold flex items-center gap-2 active:opacity-80 transition-opacity"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            立即使用AI新建组件
          </button>
        )}
        <div className="flex gap-sm">
          <button className="p-2 text-on-surface-variant hover:text-primary">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
