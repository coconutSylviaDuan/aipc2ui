import React from "react";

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

export default SpecSelector;
