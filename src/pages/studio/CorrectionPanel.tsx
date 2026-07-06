import React, { useState } from "react";
import { useAgentStore } from "../../stores/agentStore";
import { getWS } from "./AIStudio";
import type { Stage } from "../../types/agent";

interface CorrectionPanelProps {
  stage: Stage;
}

const CorrectionPanel: React.FC<CorrectionPanelProps> = () => {
  const [input, setInput] = useState("");
  const corrections = useAgentStore((s) => s.corrections);

  const handleSubmit = () => {
    if (!input.trim()) return;
    const ws = getWS();
    if (ws) {
      ws.correct(input.trim());
      setInput("");
    }
  };

  return (
    <div className="bg-white border border-outline-variant rounded-lg p-4 space-y-3">
      <h3 className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
        修正意见
      </h3>

      {/* Correction history */}
      {corrections.length > 0 && (
        <div className="space-y-1.5 max-h-40 overflow-y-auto">
          {corrections.map((c) => (
            <div key={c.index} className="flex items-start gap-2 text-xs">
              <span className="text-[10px] text-on-surface-variant/50 shrink-0 mt-0.5">
                #{c.index}
              </span>
              <div className="bg-surface-container-low rounded px-2 py-1 flex-1">
                <p className="text-[11px] text-on-surface">{c.opinion}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <input
          className="flex-1 text-xs px-3 py-2 border border-outline-variant rounded focus:outline-none focus:border-primary"
          placeholder="输入修正意见，如：盘口改成五档买卖盘..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <button
          onClick={handleSubmit}
          disabled={!input.trim()}
          className="text-[11px] px-3 py-1.5 bg-primary text-white rounded hover:bg-slate-800 font-bold transition-colors disabled:bg-gray-200 disabled:text-gray-400 shrink-0"
        >
          提交修正
        </button>
      </div>
    </div>
  );
};

export default CorrectionPanel;
