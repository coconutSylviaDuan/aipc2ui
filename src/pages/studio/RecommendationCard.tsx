import React from "react";

interface RecommendationCardProps {
  recommendation: string;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => (
  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
    <div className="flex items-center gap-2 mb-2">
      <span className="material-symbols-outlined text-[16px] text-primary">auto_awesome</span>
      <span className="text-[11px] font-bold text-primary uppercase">推荐方案</span>
    </div>
    <p className="text-xs text-on-surface leading-relaxed">{recommendation}</p>
  </div>
);

export default RecommendationCard;
