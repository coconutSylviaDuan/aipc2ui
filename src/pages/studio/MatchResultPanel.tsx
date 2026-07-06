import React from "react";
import { useAgentStore } from "../../stores/agentStore";
import ScoreRadar from "./ScoreRadar";
import GapList from "./GapList";
import RecommendationCard from "./RecommendationCard";

const DECISION_LABELS: Record<string, { text: string; color: string }> = {
  use: { text: "直接使用", color: "bg-green-50 text-green-700 border-green-200" },
  extend: { text: "扩展后使用", color: "bg-blue-50 text-blue-700 border-blue-200" },
  create: { text: "新建", color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
  skip: { text: "跳过", color: "bg-gray-50 text-gray-500 border-gray-200" },
};

const MatchResultPanel: React.FC = () => {
  const data = useAgentStore((s) => s.matchResult);

  if (!data) return null;

  return (
    <div className="space-y-4">
      {/* Matched Components */}
      <div className="bg-white border border-outline-variant rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-on-surface">组件匹配结果</h3>
          <span className="text-[10px] text-on-surface-variant">{data.matched_components.length} 个匹配</span>
        </div>
        <div className="space-y-3">
          {data.matched_components.map((m, i) => {
            const dec = DECISION_LABELS[m.decision] || DECISION_LABELS.skip;
            return (
              <div key={i} className="border border-outline-variant/50 rounded p-3">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-xs font-bold text-on-surface">{m.candidate_name}</span>
                    <span className="text-[10px] text-on-surface-variant ml-2">
                      ← {m.requirement_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-primary">{m.total} 分</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded border ${dec.color}`}>
                      {dec.text}
                    </span>
                  </div>
                </div>
                <ScoreRadar scores={m.scores} />
                {m.modifications_needed.length > 0 && (
                  <div className="mt-2 text-[10px] text-on-surface-variant">
                    需修改: {m.modifications_needed.join("、")}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Matched Templates */}
      {data.matched_templates.length > 0 && (
        <div className="bg-white border border-outline-variant rounded-lg p-4">
          <h3 className="text-sm font-bold text-on-surface mb-3">模板匹配结果</h3>
          <div className="space-y-2">
            {data.matched_templates.map((m, i) => {
              const dec = DECISION_LABELS[m.decision] || DECISION_LABELS.skip;
              return (
                <div key={i} className="flex items-center justify-between py-1.5 border-b border-outline-variant/50 last:border-0">
                  <div>
                    <span className="text-xs font-bold text-on-surface">{m.candidate_name}</span>
                    <span className="text-[10px] text-on-surface-variant ml-2">← {m.requirement_name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-primary">{m.total} 分</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${dec.color}`}>
                      {dec.text}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Gaps */}
      {data.gaps.length > 0 && <GapList gaps={data.gaps} />}

      {/* Recommendation */}
      <RecommendationCard recommendation={data.recommendation} />
    </div>
  );
};

export default MatchResultPanel;
