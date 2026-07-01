import React, { useState } from "react";

const PreviewPanel: React.FC = () => {
  const [tradeSide, setTradeSide] = useState<"buy" | "sell">("buy");

  return (
    <div className="flex-1 p-gutter overflow-y-auto bg-background min-h-0">
      <section className="max-w-[320px] bg-white p-4 flex flex-col gap-4 border border-outline-variant rounded-lg shadow-sm mx-auto">
        <div className="bg-surface-container-low px-2 py-2 rounded border border-outline-variant/50 relative">
          <input
            placeholder="输入6位代码"
            maxLength={6}
            className="w-full bg-white border border-outline-variant rounded px-2.5 py-3 pr-24 text-base font-bold text-on-surface focus:outline-none focus:border-primary"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col items-end leading-tight pointer-events-none">
            <span className="font-bold text-xs text-on-surface">国泰海通</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-error font-bold text-xs">18.42</span>
              <span className="text-[9px] text-error font-bold">+1.25%</span>
            </div>
          </div>
        </div>
        <div className="flex bg-surface-container-low p-1 rounded-lg">
          <button
            onClick={() => setTradeSide("buy")}
            className={`flex-1 py-1 font-bold text-xs uppercase transition-all ${
              tradeSide === "buy" ? "bg-white shadow-sm rounded-md text-error" : "text-outline"
            }`}
          >
            买入
          </button>
          <button
            onClick={() => setTradeSide("sell")}
            className={`flex-1 py-1 font-bold text-xs uppercase transition-all ${
              tradeSide === "sell" ? "bg-white shadow-sm rounded-md text-primary" : "text-outline"
            }`}
          >
            卖出
          </button>
        </div>
        <div className="space-y-4">
          <div className="relative">
            <label className="absolute left-2 top-1 text-[8px] text-outline font-bold uppercase">价格</label>
            <input className="w-full bg-white border border-outline-variant rounded p-3 pt-4 text-right font-bold text-sm" defaultValue="18.42" />
          </div>
          <div className="relative">
            <label className="absolute left-2 top-1 text-[8px] text-outline font-bold uppercase">数量</label>
            <input className="w-full bg-white border border-outline-variant rounded p-3 pt-4 text-right font-bold text-sm" placeholder="100" />
          </div>
        </div>
        <button
          className={`w-full py-3 text-white font-bold rounded-lg hover:brightness-110 shadow-lg transition-colors ${
            tradeSide === "buy" ? "bg-error" : "bg-primary"
          }`}
        >
          {tradeSide === "buy" ? "买入 国泰海通" : "卖出 国泰海通"}
        </button>
        <div className="mt-auto px-3 py-2 bg-primary/5 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2 text-primary mb-1">
            <span className="material-symbols-outlined text-[14px] animate-pulse">psychology</span>
            <span className="text-[9px] font-bold uppercase">AI 助手</span>
          </div>
          <p className="text-[9px] text-on-surface-variant leading-snug">
            检测到大单护盘，支撑位 18.25。建议关注 MACD 金叉信号。
          </p>
        </div>
      </section>
    </div>
  );
};

export default PreviewPanel;
