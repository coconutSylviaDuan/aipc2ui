import React from "react";

interface ConfidenceBadgeProps {
  confidence: number;
}

const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({ confidence }) => {
  const pct = Math.round(confidence * 100);
  const isHigh = confidence >= 0.7;

  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-16 h-1.5 rounded-full ${isHigh ? "bg-gray-100" : "bg-yellow-100"}`}>
        <div
          className={`h-full rounded-full transition-all ${isHigh ? "bg-green-500" : "bg-yellow-500"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span
        className={`text-[11px] font-bold ${isHigh ? "text-green-600" : "text-yellow-600"}`}
      >
        {pct}%
      </span>
      {!isHigh && (
        <span className="material-symbols-outlined text-[14px] text-yellow-500" title="置信度较低">
          warning
        </span>
      )}
    </div>
  );
};

export default ConfidenceBadge;
