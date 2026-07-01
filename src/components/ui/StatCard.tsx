import React from "react";

interface StatCardProps {
  label: string;
  value: string;
  trend?: { text: string; positive?: boolean };
  icon?: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, trend, icon }) => {
  return (
    <div className="bg-white border border-outline-variant p-lg">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[11px] text-on-surface-variant uppercase font-bold">{label}</span>
        {icon && <span className="material-symbols-outlined text-secondary">{icon}</span>}
      </div>
      <div className="text-[24px] font-bold text-on-surface">{value}</div>
      {trend && (
        <div className={`text-[11px] mt-1 ${trend.positive ? "text-green-600" : "text-on-surface-variant"}`}>
          {trend.text}
        </div>
      )}
    </div>
  );
};

export default StatCard;
