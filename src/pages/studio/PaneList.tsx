import React from "react";
import ComponentCard from "../../components/widgets/ComponentCard";

interface PaneListProps {
  panes: string[];
}

const PaneList: React.FC<PaneListProps> = ({ panes }) => {
  return (
    <section>
      <div className="flex justify-between items-center mb-sm">
        <label className="text-[10px] font-bold uppercase text-on-surface-variant">窗格组件清单</label>
        <button className="text-secondary text-[10px] font-bold hover:underline">+ 添加</button>
      </div>
      <div className="space-y-2">
        {panes.map((pane) => (
          <ComponentCard key={pane} name={pane} />
        ))}
      </div>
    </section>
  );
};

export default PaneList;
