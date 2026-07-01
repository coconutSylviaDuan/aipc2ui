import React from "react";

interface NodePaletteProps {
  nodes: string[];
}

const NodePalette: React.FC<NodePaletteProps> = ({ nodes }) => {
  return (
    <aside className="w-72 border-r border-outline-variant bg-white flex flex-col p-md gap-lg overflow-y-auto">
      <div>
        <label className="text-[10px] font-bold uppercase tracking-wider mb-sm block">可用接口 (Nodes)</label>
        <div className="space-y-sm">
          {nodes.map((node) => (
            <div
              key={node}
              className="p-sm bg-surface-container-low border border-outline-variant rounded flex items-center gap-3 cursor-move hover:border-secondary"
            >
              <span className="material-symbols-outlined text-secondary">database</span>
              <div>
                <p className="text-[14px] font-semibold">{node}</p>
                <p className="text-[10px] opacity-60">System Module</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default NodePalette;
