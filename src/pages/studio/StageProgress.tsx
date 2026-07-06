import React from "react";
import { useAgentStore } from "../../stores/agentStore";
import type { Stage } from "../../types/agent";

const PHASE1_STAGES: { stage: Stage; label: string; icon: string }[] = [
  { stage: "INIT", label: "初始化工作区", icon: "build" },
  { stage: "GENERATING_SPEC", label: "需求结构化", icon: "description" },
  { stage: "RETRIEVING_ASSETS", label: "资产拉取", icon: "cloud_download" },
  { stage: "MATCHING_ASSETS", label: "资产匹配分析", icon: "find_in_page" },
  { stage: "GENERATING_PLAN", label: "生成实施计划", icon: "auto_awesome" },
  { stage: "GENERATING_TASKS", label: "生成任务清单", icon: "checklist" },
];

const GENERATING_STAGES = new Set<Stage>([
  "GENERATING_SPEC", "MATCHING_ASSETS", "GENERATING_PLAN", "GENERATING_TASKS",
]);

const StageProgress: React.FC = () => {
  const stage = useAgentStore((s) => s.stage);

  const getStatus = (s: Stage): "completed" | "active" | "pending" | "blocked" => {
    const currentIdx = PHASE1_STAGES.findIndex((p) => p.stage === stage);
    const itemIdx = PHASE1_STAGES.findIndex((p) => p.stage === s);

    if (itemIdx < currentIdx) return "completed";
    if (itemIdx === currentIdx) return "active";
    if (itemIdx === currentIdx + 1 && stage !== "BLOCKED") return "pending";
    return "pending";
  };

  if (stage === "INIT") return null;

  const statusIcons: Record<string, string> = {
    completed: "check_circle",
    active: "radio_button_checked",
    pending: "radio_button_unchecked",
    blocked: "error",
  };

  return (
    <section>
      <label className="text-[10px] font-bold uppercase text-on-surface-variant block mb-3">
        阶段进度
      </label>
      <div className="space-y-1">
        {PHASE1_STAGES.map(({ stage: s, label, icon }) => {
          const status = getStatus(s);
          const isActive = status === "active";

          return (
            <div
              key={s}
              className={`flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors ${
                isActive ? "font-bold" : ""
              }`}
            >
              <span
                className={`material-symbols-outlined text-[16px] ${
                  status === "completed" ? "text-green-600" :
                  status === "active" ? "text-primary" :
                  "text-gray-300"
                }`}
              >
                {statusIcons[status]}
              </span>
              <span className={`material-symbols-outlined text-[14px] ${
                isActive ? "text-primary" : "text-on-surface-variant"
              }`}>
                {icon}
              </span>
              <span className={isActive ? "text-primary" : "text-on-surface-variant"}>
                {label}
              </span>
              {isActive && GENERATING_STAGES.has(s) && (
                <span className="material-symbols-outlined text-[12px] animate-spin ml-auto text-primary">
                  progress_activity
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default StageProgress;
