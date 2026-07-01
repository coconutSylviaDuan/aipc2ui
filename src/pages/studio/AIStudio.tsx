import React, { useState } from "react";
import Header from "../../components/layout/Header";
import TemplateInfo from "./TemplateInfo";
import PaneList from "./PaneList";
import PromptTemplateList from "../../components/widgets/PromptTemplateList";
import PromptFactory from "./PromptFactory";
import CodePanel from "./CodePanel";
import PreviewPanel from "./PreviewPanel";
import PromptEditor from "./PromptEditor";
import ActionBar from "./ActionBar";
import Modal from "../../components/ui/Modal";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import VersionHistory from "../../components/ui/VersionHistory";

const defaultCode = `<section className="col-span-12 lg:col-span-3 bg-white p-4 flex flex-col gap-4 overflow-y-auto">
  <div className="bg-surface-container-low px-2 py-2 rounded border border-outline-variant/50 relative">
    <input placeholder="输入6位代码" maxLength={6} className="w-full bg-white border border-outline-variant rounded px-2.5 py-3 pr-24 text-base font-bold text-on-surface focus:outline-none focus:border-primary" />
    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col items-end leading-tight pointer-events-none">
      <span className="font-bold text-xs text-on-surface">国泰海通</span>
      <div className="flex items-baseline gap-1 mt-0.5">
        <span className="text-error font-bold text-xs">18.42</span>
        <span className="text-[9px] text-error font-bold">+1.25%</span>
      </div>
    </div>
  </div>
  <div className="flex bg-surface-container-low p-1 rounded-lg">
    <button className="flex-1 py-1 font-bold text-xs uppercase transition-all bg-white shadow-sm rounded-md text-error">买入</button>
    <button className="flex-1 py-1 font-bold text-xs uppercase transition-all text-outline">卖出</button>
  </div>
  <div className="space-y-4">
    <div className="relative">
      <label className="absolute left-2 top-1 text-[8px] text-outline font-bold uppercase">价格</label>
      <input className="w-full bg-white border border-outline-variant rounded p-3 pt-4 text-right font-bold text-sm" defaultValue="18.42"/>
    </div>
    <div className="relative">
      <label className="absolute left-2 top-1 text-[8px] text-outline font-bold uppercase">数量</label>
      <input className="w-full bg-white border border-outline-variant rounded p-3 pt-4 text-right font-bold text-sm" placeholder="100"/>
    </div>
  </div>
  <button className="w-full py-3 text-white font-bold rounded-lg hover:brightness-110 shadow-lg transition-colors bg-error">买入 国泰海通</button>
  <div className="mt-auto px-3 py-2 bg-primary/5 rounded-lg border border-primary/20">
    <div className="flex items-center gap-2 text-primary mb-1">
      <span className="material-symbols-outlined text-[14px] animate-pulse">psychology</span>
      <span className="text-[9px] font-bold uppercase">AI 助手</span>
    </div>
    <p className="text-[9px] text-on-surface-variant leading-snug">检测到大单护盘，支撑位 18.25。建议关注 MACD 金叉信号。</p>
  </div>
</section>`;

const defaultTemplates = [
  { name: "买入卖出模块", version: "v2.4", active: true },
  { name: "风险评估模型", version: "v2.1" },
  { name: "AI投研分析", version: "v1.8" },
  { name: "自选股监控", version: "v1.2" },
];

const defaultVersions = [
  { version: "v2.4", time: "10 分钟前", user: "张伟", note: "优化了资产代码权重解析...", current: true },
  { version: "v2.3", time: "1 小时前", user: "李娜", note: "新增 Beta 分布参数校验..." },
  { version: "v2.2", time: "昨天", user: "王强", note: "修复多资产组合风险敞口计算..." },
  { version: "v2.1", time: "3 天前", user: "赵敏", note: "更新提示词基础框架，新增变量占位符..." },
];

const AIStudio: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [code, setCode] = useState(defaultCode);

  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="AI智能界面生成管理" />
      <div className="flex-1 overflow-hidden flex bg-surface-container-low min-h-0">
        <div className="w-72 border-r border-outline-variant bg-white p-gutter space-y-gutter overflow-y-auto shrink-0">
          <TemplateInfo />
          <PaneList panes={["实时 K 线图", "订单簿深度", "执行日志", "买卖委托组件"]} />
          <PromptTemplateList templates={defaultTemplates} />
        </div>
        <section className="flex-1 flex flex-col border-r-0 p-gutter min-h-0">
          <PromptFactory />
          <CodePanel
            code={code}
            showPreview={showPreview}
            onTogglePreview={() => setShowPreview(!showPreview)}
            onOpenHistory={() => setShowVersionHistory(true)}
            onCodeChange={setCode}
          />
          {showPreview && <PreviewPanel />}
          <PromptEditor />
          <ActionBar
            onGenerate={() => setShowModal(true)}
            onPublish={() => setShowVersionHistory(true)}
          />
        </section>
      </div>
      <Modal open={showModal} title="测试生成中..." onClose={() => setShowModal(false)}>
        <LoadingSpinner />
      </Modal>
      {showVersionHistory && (
        <VersionHistory
          versions={defaultVersions}
          onClose={() => setShowVersionHistory(false)}
          onNewVersion={() => {}}
        />
      )}
    </div>
  );
};

export default AIStudio;
