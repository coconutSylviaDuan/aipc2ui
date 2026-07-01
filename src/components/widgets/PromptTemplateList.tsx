import React from "react";

interface Template {
  name: string;
  version: string;
  active?: boolean;
}

interface PromptTemplateListProps {
  templates: Template[];
  onSelect?: (name: string) => void;
  onNew?: () => void;
}

const PromptTemplateList: React.FC<PromptTemplateListProps> = ({ templates, onSelect, onNew }) => {
  return (
    <section>
      <div className="flex justify-between items-center mb-sm">
        <label className="text-[10px] font-bold uppercase text-on-surface-variant">提示词模板列表</label>
        <button onClick={onNew} className="text-secondary text-[10px] font-bold hover:underline">
          + 新建
        </button>
      </div>
      <div className="space-y-2">
        {templates.map((t) => (
          <div
            key={t.name}
            onClick={() => onSelect?.(t.name)}
            className={`p-sm border rounded cursor-pointer transition-all ${
              t.active
                ? "border-secondary bg-secondary/10"
                : "border-outline-variant bg-surface-container-lowest hover:border-secondary"
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-[12px] font-bold">{t.name}</span>
              <span className="text-[10px] text-on-surface-variant">{t.version}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PromptTemplateList;
