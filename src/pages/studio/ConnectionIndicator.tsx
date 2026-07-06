import React from "react";
import { useAgentStore } from "../../stores/agentStore";
import { getWS } from "./AIStudio";
import type { WSStatus } from "../../types/agent";

const statusConfig: Record<WSStatus, { color: string; label: string; icon: string }> = {
  connected: { color: "bg-green-500", label: "已连接", icon: "wifi" },
  connecting: { color: "bg-yellow-500", label: "连接中...", icon: "wifi" },
  reconnecting: { color: "bg-yellow-500", label: "重连中...", icon: "wifi" },
  disconnected: { color: "bg-red-500", label: "已断开", icon: "wifi_off" },
};

const ConnectionIndicator: React.FC = () => {
  const wsStatus = useAgentStore((s) => s.wsStatus);
  const taskId = useAgentStore((s) => s.taskId);
  const config = statusConfig[wsStatus];

  const handleRetry = () => {
    const ws = getWS();
    if (ws && taskId) {
      ws.connect(taskId);
    }
  };

  if (!taskId) return null;

  return (
    <div className="flex items-center gap-2 text-xs">
      <span className={`inline-block w-2 h-2 rounded-full ${config.color}`} />
      <span className="text-on-surface-variant">{config.label}</span>
      {wsStatus === "disconnected" && (
        <button
          onClick={handleRetry}
          className="ml-auto text-primary text-[10px] font-bold hover:underline"
        >
          重试
        </button>
      )}
    </div>
  );
};

export default ConnectionIndicator;
