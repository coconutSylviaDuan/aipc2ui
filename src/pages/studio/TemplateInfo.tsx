import React from "react";

interface TemplateInfoProps {
  value?: string;
  onChange?: (value: string) => void;
}

const TemplateInfo: React.FC<TemplateInfoProps> = ({ value = "买入卖出模块 v2.4", onChange }) => {
  return (
    <section>
      <label className="text-[10px] font-bold uppercase block mb-sm text-on-surface-variant">模板基本信息</label>
      <input
        className="w-full py-2 border-b border-outline-variant text-[14px] focus:outline-none focus:border-secondary bg-transparent"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </section>
  );
};

export default TemplateInfo;
