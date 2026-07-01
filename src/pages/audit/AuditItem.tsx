import React from "react";

interface DiffLine {
  type: "added" | "removed";
  text: string;
}

interface AuditItemProps {
  title: string;
  submitter: string;
  time: string;
  risk: string;
  riskVariant: "low" | "medium" | "high";
  diffs: DiffLine[];
}

const riskStyles: Record<string, string> = {
  low: "bg-green-100 text-green-800",
  medium: "bg-secondary-container text-on-secondary-container",
  high: "bg-red-100 text-red-800",
};

const AuditItem: React.FC<AuditItemProps> = ({ title, submitter, time, risk, riskVariant, diffs }) => {
  return (
    <div className="bg-white border border-outline-variant overflow-hidden">
      <div className="p-md border-b border-outline-variant flex justify-between bg-surface-container-lowest">
        <div className="flex gap-md">
          <div className="w-10 h-10 bg-primary-fixed text-primary flex items-center justify-center rounded">
            <span className="material-symbols-outlined">schema</span>
          </div>
          <div>
            <h4 className="font-bold text-primary">{title}</h4>
            <p className="text-[11px] opacity-60">提交人: {submitter} • {time}</p>
          </div>
        </div>
        <span className={`px-2 py-1 text-[10px] font-bold rounded h-fit ${riskStyles[riskVariant]}`}>
          {risk}
        </span>
      </div>
      <div className="p-md bg-surface-container-low font-mono text-[12px] space-y-1">
        <div className="bg-white p-4 border border-outline-variant">
          {diffs.map((d, i) => (
            <div
              key={i}
              className={d.type === "added" ? "text-green-600" : "text-red-500 line-through"}
            >
              {d.type === "added" ? "+ " : "- "}
              {d.text}
            </div>
          ))}
        </div>
      </div>
      <div className="p-md flex gap-md justify-end">
        <button className="px-lg py-2 border border-red-500 text-red-500 font-bold hover:bg-red-50 transition-all">
          拒绝
        </button>
        <button className="px-lg py-2 bg-primary text-white font-bold hover:opacity-90 transition-all">
          通过审核
        </button>
      </div>
    </div>
  );
};

export default AuditItem;
