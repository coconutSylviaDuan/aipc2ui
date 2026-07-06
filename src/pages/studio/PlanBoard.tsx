import React from "react";
import { useAgentStore } from "../../stores/agentStore";
import PlanStepCard from "./PlanStepCard";
import FileChangeList from "./FileChangeList";
import RiskCard from "./RiskCard";
import PreCheckList from "./PreCheckList";

const PlanBoard: React.FC = () => {
  const plan = useAgentStore((s) => s.plan);

  if (!plan) return null;

  return (
    <div className="bg-white border border-outline-variant rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-on-surface">实施计划</h3>
        <span className="text-[10px] text-on-surface-variant">预估: {plan.estimated_effort}</span>
      </div>

      <p className="text-xs text-on-surface-variant leading-relaxed">{plan.overview}</p>

      {/* Steps */}
      <div>
        <span className="text-[10px] font-bold uppercase text-on-surface-variant block mb-2">
          开发步骤 ({plan.development_steps.length})
        </span>
        <div className="space-y-2">
          {plan.development_steps.map((step, i) => (
            <PlanStepCard key={i} step={step} />
          ))}
        </div>
      </div>

      {/* Files */}
      <div className="grid grid-cols-2 gap-4">
        <FileChangeList
          title="新建文件"
          files={plan.files_to_create}
          type="create"
        />
        <FileChangeList
          title="修改文件"
          files={plan.files_to_modify}
          type="modify"
        />
      </div>

      {/* Dependencies */}
      {plan.dependencies.length > 0 && (
        <div>
          <span className="text-[10px] font-bold uppercase text-on-surface-variant block mb-1.5">
            新增依赖
          </span>
          <div className="flex flex-wrap gap-1">
            {plan.dependencies.map((dep) => (
              <code key={dep} className="text-[10px] px-2 py-0.5 bg-surface-container-low rounded text-primary">
                {dep}
              </code>
            ))}
          </div>
        </div>
      )}

      {/* Risks */}
      {plan.risks.length > 0 && (
        <div>
          <span className="text-[10px] font-bold uppercase text-on-surface-variant block mb-2">
            风险清单 ({plan.risks.length})
          </span>
          <div className="space-y-2">
            {plan.risks.map((risk, i) => (
              <RiskCard key={i} risk={risk} />
            ))}
          </div>
        </div>
      )}

      {/* Pre-checks */}
      {plan.pre_checks.length > 0 && (
        <PreCheckList items={plan.pre_checks} />
      )}
    </div>
  );
};

export default PlanBoard;
