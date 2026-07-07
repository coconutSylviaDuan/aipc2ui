import React, { useState } from "react";
import { api } from "../../services/api";
import { useAgentStore } from "../../stores/agentStore";
import { getWS } from "./AIStudio";

const BUSINESS_TYPES = [
  { value: "", label: "自动识别" },
  { value: "EFICC", label: "EFICC" },
  { value: "道合", label: "道合" },
  { value: "通用", label: "通用" },
];

const RequirementInput: React.FC = () => {
  const [requirement, setRequirement] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setTaskId = useAgentStore((s) => s.setTaskId);

  const handleSubmit = async () => {
    if (!requirement.trim()) return;

    setSubmitting(true);
    setError(null);

    try {
      const { task_id } = await api.createTask(requirement.trim(), businessType);
      setTaskId(task_id);

      const ws = getWS();
      if (ws) {
        ws.connect(task_id);
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Failed to submit requirement";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-gutter">
      <div className="w-full max-w-2xl space-y-4">
        <div className="text-center mb-2">
          <span className="material-symbols-outlined text-5xl text-primary mb-3 block">psychology</span>
          <h2 className="text-lg font-bold text-on-surface">AI 界面生成助手</h2>
          <p className="text-xs text-on-surface-variant mt-1">
            描述你想要创建的页面或组件，AI 将自动分析、匹配资产并生成实施计划
          </p>
        </div>

        <div className="bg-white border border-outline-variant rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-bold text-on-surface-variant shrink-0">业务类型</span>
            <select
              className="text-xs border border-outline-variant rounded px-2 py-1 bg-white text-on-surface"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
            >
              {BUSINESS_TYPES.map((bt) => (
                <option key={bt.value} value={bt.value}>{bt.label}</option>
              ))}
            </select>
          </div>
          <textarea
            className="w-full h-32 p-3 text-sm resize-none focus:outline-none border border-outline-variant rounded"
            placeholder="例如：创建一个支持K线和报价的股票详情页模板..."
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            disabled={submitting}
          />
          <div className="flex items-center justify-between mt-3">
            <div className="flex flex-wrap gap-1.5">
              {["股票详情页", "交易下单组件", "持仓管理面板", "行情概览"].map((hint) => (
                <button
                  key={hint}
                  onClick={() => setRequirement(hint)}
                  className="text-[10px] px-2 py-0.5 bg-surface-container-low border border-outline-variant rounded hover:bg-surface-container text-on-surface-variant"
                >
                  {hint}
                </button>
              ))}
            </div>
            <button
              onClick={handleSubmit}
              disabled={!requirement.trim() || submitting}
              className={`px-4 py-2 rounded text-sm font-bold flex items-center gap-1.5 transition-colors ${
                !requirement.trim() || submitting
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-primary text-white hover:bg-slate-800"
              }`}
            >
              {submitting ? (
                <>
                  <span className="material-symbols-outlined text-[14px] animate-spin">progress_activity</span>
                  提交中...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[14px]">send</span>
                  提交需求
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded p-3 text-xs text-red-600">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default RequirementInput;
