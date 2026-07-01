import React from "react";

interface LoadingSpinnerProps {
  text?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ text = "正在连接后端推理集群 [Agent: Opencode-001]" }) => {
  return (
    <div className="h-40 bg-slate-50 border border-outline-variant p-md flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <span className="text-[12px] text-on-surface-variant">{text}</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
