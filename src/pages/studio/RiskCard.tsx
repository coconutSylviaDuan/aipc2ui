import React from "react";
import type { RiskItem } from "../../types/agent";

interface RiskCardProps {
  risk: RiskItem;
}

const levelConfig: Record<string, string> = {
  high: "border-red-200 bg-red-50",
  medium: "border-yellow-200 bg-yellow-50",
  low: "border-gray-200 bg-gray-50",
};

const levelBadge: Record<string, string> = {
  high: "bg-red-100 text-red-700",
  medium: "bg-yellow-100 text-yellow-700",
  low: "bg-gray-100 text-gray-600",
};

const RiskCard: React.FC<RiskCardProps> = ({ risk }) => (
  <div className={`border rounded p-2.5 ${levelConfig[risk.level]}`}>
    <div className="flex items-center gap-2 mb-1">
      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${levelBadge[risk.level]}`}>
        {risk.level.toUpperCase()}
      </span>
      <span className="text-[10px] text-on-surface-variant">步骤 {risk.step}</span>
    </div>
    <p className="text-xs text-on-surface font-bold">{risk.description}</p>
    <div className="grid grid-cols-2 gap-2 mt-2">
      <div>
        <span className="text-[9px] font-bold uppercase text-green-600">缓解措施</span>
        <p className="text-[10px] text-on-surface-variant">{risk.mitigation}</p>
      </div>
      <div>
        <span className="text-[9px] font-bold uppercase text-primary">备用方案</span>
        <p className="text-[10px] text-on-surface-variant">{risk.fallback}</p>
      </div>
    </div>
  </div>
);

export default RiskCard;
