import React from "react";
import CodeEditor from "../../components/ui/CodeEditor";

interface CodePanelProps {
  code: string;
  showPreview: boolean;
  onTogglePreview: () => void;
  onOpenHistory: () => void;
  onCodeChange?: (code: string) => void;
}

const CodePanel: React.FC<CodePanelProps> = ({
  code,
  showPreview,
  onTogglePreview,
  onOpenHistory,
  onCodeChange,
}) => {
  return (
    <div className="bg-white border border-outline-variant flex-1 flex flex-col mb-4 overflow-hidden min-h-0">
      <div className="bg-surface-container-high px-md py-2 border-b border-outline-variant flex justify-between items-center shrink-0">
        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
          TSX 代码
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={onTogglePreview}
            className={`text-[11px] px-3 py-1 rounded font-medium transition-colors ${
              showPreview
                ? "bg-primary text-white"
                : "border border-outline-variant bg-white text-on-surface hover:bg-surface-container"
            }`}
          >
            生成Web组件预览
          </button>
          <button
            onClick={onTogglePreview}
            className={`text-[11px] px-3 py-1 rounded font-medium transition-colors ${
              !showPreview
                ? "bg-primary text-white"
                : "border border-outline-variant bg-white text-primary hover:bg-surface-container"
            }`}
          >
            TSX 代码
          </button>
          <span
            className="material-symbols-outlined text-[18px] text-primary cursor-pointer hover:scale-110 transition-transform"
            title="查看版本历史"
            onClick={onOpenHistory}
          >
            history
          </span>
        </div>
      </div>
      {!showPreview && <CodeEditor code={code} onChange={onCodeChange} />}
    </div>
  );
};

export default CodePanel;
