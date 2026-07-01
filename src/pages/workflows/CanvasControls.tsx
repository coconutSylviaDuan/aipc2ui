import React from "react";

const CanvasControls: React.FC = () => {
  return (
    <div className="absolute bottom-md left-md flex gap-sm">
      <div className="flex items-center bg-white border border-outline-variant rounded p-1">
        <button className="p-1 hover:bg-surface-container"><span className="material-symbols-outlined">add</span></button>
        <span className="px-4 font-mono text-[12px]">100%</span>
        <button className="p-1 hover:bg-surface-container"><span className="material-symbols-outlined">remove</span></button>
      </div>
    </div>
  );
};

export default CanvasControls;
