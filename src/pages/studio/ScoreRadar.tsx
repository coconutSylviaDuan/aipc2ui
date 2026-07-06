import React from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import type { DimensionScores } from "../../types/agent";

interface ScoreRadarProps {
  scores: DimensionScores;
}

const DIMENSION_LABELS: Record<keyof DimensionScores, string> = {
  function: "功能匹配",
  interface: "接口匹配",
  ui: "UI匹配",
  extend: "扩展成本",
  risk: "维护风险",
};

const ScoreRadar: React.FC<ScoreRadarProps> = ({ scores }) => {
  const data = (Object.keys(scores) as (keyof DimensionScores)[]).map((key) => ({
    dimension: DIMENSION_LABELS[key],
    score: scores[key],
    fullMark: 100,
  }));

  return (
    <div className="h-[120px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fontSize: 9, fill: "#64748b" }}
          />
          <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 8 }} />
          <Radar
            dataKey="score"
            stroke="#006686"
            fill="#006686"
            fillOpacity={0.15}
            strokeWidth={1.5}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreRadar;
