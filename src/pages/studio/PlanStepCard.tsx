import React from "react";
import type { PlanStep } from "../../types/agent";

interface PlanStepCardProps {
  step: PlanStep;
}

const PlanStepCard: React.FC<PlanStepCardProps> = ({ step }) => (
  <div className="border border-outline-variant/50 rounded p-3">
    <div className="flex items-start gap-3">
      <span className="w-6 h-6 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
        {step.step}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold text-on-surface">{step.action}</p>
        <p className="text-[10px] text-on-surface-variant mt-0.5">{step.details}</p>
        <div className="flex items-center gap-3 mt-2 text-[10px] text-on-surface-variant">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[12px]">schedule</span>
            {step.estimated_hours}h
          </span>
          {(step.files_to_create.length > 0 || step.files_to_modify.length > 0) && (
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">description</span>
              {step.files_to_create.length + step.files_to_modify.length} 文件
            </span>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default PlanStepCard;
