import React from "react";

interface ActionBarProps {
  onGenerate: () => void;
  onPublish: () => void;
}

const ActionBar: React.FC<ActionBarProps> = ({ onGenerate, onPublish }) => {
  return (
    <div className="border-t border-outline-variant bg-surface-container-lowest px-md py-2 flex items-center justify-between gap-3 shrink-0">
      <div className="flex items-center gap-3">
        <SpecSelector />
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onGenerate}
          className="text-[11px] px-3 py-1 bg-primary text-white rounded hover:bg-slate-800 font-medium transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[14px]">play_arrow</span>
          生成组件&自动测试
        </button>
        <button
          onClick={onPublish}
          className="text-[11px] px-3 py-1 border border-outline-variant bg-white text-on-surface rounded hover:bg-surface-container font-medium transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[14px]">cloud_upload</span>
          发布到版本库
        </button>
      </div>
    </div>
  );
};

const SpecSelector: React.FC = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <label className="text-[10px] font-bold uppercase text-on-surface-variant">接口工作流</label>
        <select multiple size={1} className="text-[11px] px-2 py-1 border border-outline-variant rounded bg-white text-on-surface w-[150px]">
          <option selected>买入卖出工作流</option>
          <option selected>资金可用工作流</option>
          <option selected>持仓查询工作流</option>
          <option>风控校验工作流</option>
          <option>结算清算工作流</option>
        </select>
      </div>
      <div className="flex items-center gap-2">
        <label className="text-[10px] font-bold uppercase text-on-surface-variant">SPEC规范</label>
        <select multiple size={1} className="text-[11px] px-2 py-1 border border-outline-variant rounded bg-white text-on-surface w-[150px]">
          <option selected>design.md</option>
          <option selected>code.md</option>
          <option selected>arch.md</option>
        </select>
      </div>
    </div>
  );
};

export default ActionBar;
