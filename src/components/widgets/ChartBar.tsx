import React from "react";

interface BarItem {
  day: string;
  value: number;
}

interface ChartBarProps {
  data: BarItem[];
  multiplier?: number;
}

const ChartBar: React.FC<ChartBarProps> = ({ data, multiplier = 12.4 }) => {
  return (
    <div className="flex items-end justify-between h-48 gap-2">
      {data.map((d, idx) => (
        <div key={idx} className="flex-1 flex flex-col items-center gap-1">
          <div className="text-[10px] text-on-surface-variant font-mono">
            {Math.round(d.value * multiplier)}
          </div>
          <div
            className="w-full bg-gradient-to-t from-primary to-secondary rounded-t"
            style={{ height: `${d.value}%` }}
          ></div>
          <div className="text-[10px] text-on-surface-variant">{d.day}</div>
        </div>
      ))}
    </div>
  );
};

export default ChartBar;
