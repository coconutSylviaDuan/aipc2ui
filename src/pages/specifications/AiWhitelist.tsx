import React from "react";

const AiWhitelist: React.FC = () => {
  return (
    <section className="bg-white border border-outline-variant rounded-sm p-md">
      <div className="flex items-center justify-between">
        <h3 className="text-[12px] font-bold text-primary uppercase">AI 访问白名单</h3>
        <div className="w-11 h-6 bg-secondary rounded-full relative cursor-pointer">
          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <span className="bg-surface-container text-[10px] px-2 py-1 font-bold">GPT-4-TURBO</span>
        <span className="bg-surface-container text-[10px] px-2 py-1 font-bold">CLAUDE-3</span>
      </div>
    </section>
  );
};

export default AiWhitelist;
