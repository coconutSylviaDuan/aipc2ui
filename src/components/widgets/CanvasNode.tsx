import React from "react";

interface CanvasNodeProps {
  type: "TRIGGER" | "LOGIC";
  title: string;
  description?: string;
  code?: string;
  style?: React.CSSProperties;
}

const typeStyles: Record<string, { badge: string }> = {
  TRIGGER: { badge: "bg-secondary-container text-on-secondary-container" },
  LOGIC: { badge: "bg-surface-container-highest" },
};

const CanvasNode: React.FC<CanvasNodeProps> = ({ type, title, description, code, style }) => {
  return (
    <div
      className={`absolute p-md bg-white border shadow-sm rounded-lg ${
        type === "TRIGGER" ? "border-primary" : "border-outline-variant"
      }`}
      style={style}
    >
      <div className="flex justify-between items-start mb-md">
        <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${typeStyles[type].badge}`}>
          {type}
        </span>
        <span className="material-symbols-outlined text-on-surface-variant text-[16px]">drag_indicator</span>
      </div>
      <h3 className="font-bold text-[14px] mb-xs">{title}</h3>
      {description && <p className="text-[11px] opacity-60">{description}</p>}
      {code && (
        <div className="bg-surface-container-low p-sm rounded border border-outline-variant text-[11px] font-mono text-secondary">
          {code}
        </div>
      )}
    </div>
  );
};

export default CanvasNode;
