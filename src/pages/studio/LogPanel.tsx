import React, { useRef, useEffect, useState } from "react";
import { useAgentStore } from "../../stores/agentStore";

const LogPanel: React.FC = () => {
  const logs = useAgentStore((s) => s.logs);
  const [collapsed, setCollapsed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && !collapsed) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, collapsed]);

  if (logs.length === 0) return null;

  const levelColors: Record<string, string> = {
    info: "text-on-surface-variant",
    warn: "text-yellow-600",
    error: "text-red-600",
  };

  return (
    <div className="border-t border-outline-variant bg-white shrink-0">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-4 py-1.5 bg-surface-container-high hover:bg-surface-container transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[14px] text-on-surface-variant">
            terminal
          </span>
          <span className="text-[10px] font-bold uppercase text-on-surface-variant">
            实时日志 ({logs.length})
          </span>
        </div>
        <span className="material-symbols-outlined text-[14px] text-on-surface-variant">
          {collapsed ? "expand_less" : "expand_more"}
        </span>
      </button>
      {!collapsed && (
        <div ref={scrollRef} className="h-32 overflow-y-auto p-3 space-y-0.5 font-mono">
          {logs.slice(-50).map((log, i) => (
            <div key={i} className="flex gap-2 text-[10px]">
              <span className="text-on-surface-variant/40 shrink-0">
                {new Date(log.timestamp).toLocaleTimeString()}
              </span>
              <span className={levelColors[log.level] || "text-on-surface-variant"}>
                {log.content}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LogPanel;
