import React, { useState } from "react";
import type { PreCheckItem } from "../../types/agent";

interface PreCheckListProps {
  items: PreCheckItem[];
}

const PreCheckList: React.FC<PreCheckListProps> = ({ items }) => {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const toggle = (idx: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  return (
    <div>
      <span className="text-[10px] font-bold uppercase text-on-surface-variant block mb-2">
        前置检查 ({checked.size}/{items.length})
      </span>
      <div className="space-y-1">
        {items.map((item, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            className="w-full flex items-start gap-2 p-2 text-left rounded hover:bg-surface-container-lowest transition-colors"
          >
            <span
              className={`material-symbols-outlined text-[16px] shrink-0 mt-0.5 ${
                checked.has(i) ? "text-green-500" : "text-gray-300"
              }`}
            >
              {checked.has(i) ? "check_box" : "check_box_outline_blank"}
            </span>
            <div>
              <p className={`text-xs ${checked.has(i) ? "text-on-surface line-through" : "text-on-surface font-bold"}`}>
                {item.item}
              </p>
              <p className="text-[10px] text-on-surface-variant">{item.how_to_verify}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PreCheckList;
