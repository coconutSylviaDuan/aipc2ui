import React from "react";
import { useAgentStore } from "../../stores/agentStore";
import { getWS } from "./AIStudio";

const GateActions: React.FC = () => {
  const error = useAgentStore((s) => s.error);

  const handleConfirm = () => {
    const ws = getWS();
    if (ws) ws.confirm();
  };

  const handleReject = () => {
    const ws = getWS();
    if (ws) ws.reject();
  };

  return (
    <div className="flex items-center justify-between gap-3 border-t border-outline-variant pt-4">
      <div className="flex items-center gap-2">
        {error && (
          <span className="text-[10px] text-red-500 flex items-center gap-1">
            <span className="material-symbols-outlined text-[12px]">error</span>
            {error}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={handleReject}
          className="text-[11px] px-4 py-2 border border-outline-variant bg-white text-on-surface rounded hover:bg-surface-container font-bold transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[14px]">close</span>
          拒绝
        </button>
        <button
          onClick={handleConfirm}
          className="text-[11px] px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-bold transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[14px]">check</span>
          确认
        </button>
      </div>
    </div>
  );
};

export default GateActions;
