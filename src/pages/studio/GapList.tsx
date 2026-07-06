import React from "react";
import type { AssetGap } from "../../types/agent";

interface GapListProps {
  gaps: AssetGap[];
}

const severityConfig: Record<string, { color: string; border: string; bg: string }> = {
  high: { color: "text-red-600", border: "border-red-200", bg: "bg-red-50" },
  medium: { color: "text-yellow-600", border: "border-yellow-200", bg: "bg-yellow-50" },
  low: { color: "text-gray-500", border: "border-gray-200", bg: "bg-gray-50" },
};

const GapList: React.FC<GapListProps> = ({ gaps }) => (
  <div className="bg-white border border-outline-variant rounded-lg p-4">
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-bold text-on-surface">缺失分析 (Gaps)</h3>
      <span className="text-[10px] text-on-surface-variant">{gaps.length} 项</span>
    </div>
    <div className="space-y-2">
      {gaps.map((g, i) => {
        const cfg = severityConfig[g.severity] || severityConfig.low;
        return (
          <div key={i} className={`border rounded p-2.5 ${cfg.border} ${cfg.bg}`}>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[10px] font-bold uppercase ${cfg.color}`}>
                {g.severity === "high" ? "🔴 高" : g.severity === "medium" ? "🟡 中" : "⚪ 低"}
              </span>
              <span className="text-[10px] text-on-surface-variant">{g.type}</span>
            </div>
            <p className="text-xs font-bold text-on-surface">{g.requirement_name}</p>
            <p className="text-[10px] text-on-surface-variant">{g.description}</p>
            <p className="text-[10px] text-primary mt-1">建议: {g.suggestion}</p>
          </div>
        );
      })}
    </div>
  </div>
);

export default GapList;
