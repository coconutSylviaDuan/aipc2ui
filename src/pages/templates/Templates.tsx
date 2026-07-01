import React from "react";
import Header from "../../components/layout/Header";

const Templates: React.FC = () => {
  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="布局模板管理" />
      <div className="flex-1 flex overflow-hidden">
        <div className="w-80 border-r border-outline-variant bg-white p-lg space-y-xl overflow-y-auto">
          <section>
            <label className="text-[10px] font-bold uppercase block mb-sm">模板基本信息</label>
            <input className="w-full py-2 border-b border-outline-variant text-[14px] focus:outline-none focus:border-secondary" defaultValue="Alpha-Trading-Desk-V2" />
          </section>
          <section>
            <div className="flex justify-between items-center mb-sm">
              <label className="text-[10px] font-bold uppercase">窗格组件清单</label>
              <button className="text-secondary text-[10px] font-bold">+ 添加</button>
            </div>
            <div className="space-y-2">
              {["实时 K 线图", "订单簿深度", "执行日志"].map((c) => (
                <div key={c} className="flex justify-between p-sm border border-outline-variant rounded bg-surface-container-lowest cursor-move">
                  <span className="text-[12px]">{c}</span>
                  <span className="material-symbols-outlined text-[14px]">settings</span>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className="flex-1 bg-surface-container-low p-gutter flex flex-col">
          <div className="grid grid-cols-12 grid-rows-6 gap-base flex-1">
            <div className="col-span-8 row-span-4 bg-white border border-outline-variant flex flex-col">
              <div className="h-8 border-b border-outline-variant px-sm flex items-center justify-between bg-surface-container-low text-[11px] font-bold">
                <span>BTC/USDT - 实时 K 线</span>
                <span className="material-symbols-outlined text-[14px]">close</span>
              </div>
              <div className="flex-1 bg-slate-100 flex items-center justify-center opacity-40">
                <span className="material-symbols-outlined text-[48px]">show_chart</span>
              </div>
            </div>
            <div className="col-span-4 row-span-3 bg-white border border-outline-variant flex flex-col">
              <div className="h-8 border-b border-outline-variant px-sm flex items-center justify-between bg-surface-container-low text-[11px] font-bold">
                <span>订单簿深度</span>
              </div>
              <div className="flex-1 p-sm space-y-1 font-mono text-[10px]">
                <div className="flex justify-between text-red-500"><span>28450.50</span><span>0.421</span></div>
                <div className="flex justify-between text-green-500"><span>28447.10</span><span>2.115</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Templates;
