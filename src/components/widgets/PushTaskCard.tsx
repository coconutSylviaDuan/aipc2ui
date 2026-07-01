import React from "react";

interface PushTask {
  name: string;
  targetCount: number;
  version: string;
  status: string;
  onViewDetail?: () => void;
  onToggle?: () => void;
}

const statusColors: Record<string, string> = {
  "推送中": "bg-green-100 text-green-700",
  "已停止": "bg-gray-100 text-gray-600",
};

const PushTaskCard: React.FC<PushTask> = ({
  name,
  targetCount,
  version,
  status,
  onViewDetail,
  onToggle,
}) => {
  return (
    <div className="p-md border border-outline-variant rounded bg-surface-container-lowest">
      <div className="flex justify-between items-start mb-2">
        <span className="text-[12px] font-bold text-on-surface">{name}</span>
        <span className={`text-[10px] px-2 py-0.5 rounded ${statusColors[status] || "bg-gray-100 text-gray-600"}`}>
          {status}
        </span>
      </div>
      <div className="text-[11px] text-on-surface-variant mb-1">目标客户: {targetCount} 户</div>
      <div className="text-[11px] text-on-surface-variant mb-2">推送版本: {version}</div>
      <div className="flex gap-2 text-[11px]">
        <button onClick={onViewDetail} className="text-primary hover:underline">
          查看明细
        </button>
        <button onClick={onToggle} className={`hover:underline ${status === "已停止" ? "text-primary" : "text-yellow-700"}`}>
          {status === "已停止" ? "重新推送" : "暂停推送"}
        </button>
      </div>
    </div>
  );
};

export default PushTaskCard;
