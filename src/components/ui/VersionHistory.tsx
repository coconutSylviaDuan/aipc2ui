import React from "react";

interface Version {
  version: string;
  time: string;
  user: string;
  note: string;
  current?: boolean;
}

interface VersionHistoryProps {
  versions: Version[];
  onNewVersion?: () => void;
  onClose: () => void;
  title?: string;
}

const VersionHistory: React.FC<VersionHistoryProps> = ({
  versions,
  onNewVersion,
  onClose,
  title = "版本历史",
}) => {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-end p-gutter bg-black/10 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white w-[420px] h-[calc(100vh-48px)] border border-outline shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center px-gutter py-md border-b border-outline-variant bg-surface-container-high shrink-0">
          <h3 className="font-bold text-[16px] text-primary flex items-center gap-2">
            <span className="material-symbols-outlined">history</span> {title}
          </h3>
          <span
            className="material-symbols-outlined cursor-pointer text-on-surface-variant hover:text-primary"
            onClick={onClose}
          >
            close
          </span>
        </div>

        <div className="flex-1 p-gutter space-y-3 overflow-y-auto">
          {versions.map((v, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-lg ${
                v.current
                  ? "border border-primary bg-surface-container-low border-l-4 border-l-primary"
                  : "border border-outline-variant bg-white opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className={`text-[12px] font-bold ${v.current ? "text-primary" : "text-on-surface"}`}>
                  {v.version} {v.current ? "(当前)" : ""}
                </span>
                <span className="text-[10px] text-on-surface-variant">{v.time}</span>
              </div>
              <p className="text-[11px] text-on-surface-variant">{v.note || v.user}</p>
            </div>
          ))}
        </div>

        {onNewVersion && (
          <div className="px-gutter py-md border-t border-outline-variant shrink-0">
            <button
              onClick={onNewVersion}
              className="w-full bg-primary text-white py-2 font-bold text-[13px] rounded hover:bg-slate-800 transition-colors"
            >
              新建版本
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VersionHistory;
