import React from "react";

interface VersionRow {
  ver: string;
  time: string;
  user: string;
  status: string;
  calls: number;
  note: string;
  current?: boolean;
}

interface VersionTableProps {
  versions: VersionRow[];
  onPreview?: (ver: string) => void;
  onRollback?: (ver: string) => void;
}

const statusColors: Record<string, string> = {
  "已发布": "bg-green-100 text-green-700",
  "历史版本": "bg-gray-100 text-gray-600",
  "已回退": "bg-orange-100 text-orange-700",
};

const VersionTable: React.FC<VersionTableProps> = ({ versions, onPreview, onRollback }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[12px]">
        <thead>
          <tr className="bg-surface-container">
            <th className="text-left py-2 px-lg font-bold text-on-surface-variant uppercase text-[11px]">版本号</th>
            <th className="text-left py-2 px-lg font-bold text-on-surface-variant uppercase text-[11px]">发布时间</th>
            <th className="text-left py-2 px-lg font-bold text-on-surface-variant uppercase text-[11px]">发布人</th>
            <th className="text-left py-2 px-lg font-bold text-on-surface-variant uppercase text-[11px]">状态</th>
            <th className="text-left py-2 px-lg font-bold text-on-surface-variant uppercase text-[11px]">调用次数</th>
            <th className="text-left py-2 px-lg font-bold text-on-surface-variant uppercase text-[11px]">备注</th>
            <th className="text-right py-2 px-lg font-bold text-on-surface-variant uppercase text-[11px]">操作</th>
          </tr>
        </thead>
        <tbody>
          {versions.map((row, idx) => (
            <tr
              key={idx}
              className={`border-b border-outline-variant ${row.current ? "bg-secondary/5" : "hover:bg-surface-container-lowest"}`}
            >
              <td className="py-3 px-lg font-bold text-primary">{row.ver}</td>
              <td className="py-3 px-lg text-on-surface-variant">{row.time}</td>
              <td className="py-3 px-lg text-on-surface">{row.user}</td>
              <td className="py-3 px-lg">
                <span className={`text-[10px] px-2 py-0.5 rounded ${statusColors[row.status] || "bg-gray-100 text-gray-600"}`}>
                  {row.status}
                </span>
              </td>
              <td className="py-3 px-lg text-on-surface font-mono">{row.calls.toLocaleString()}</td>
              <td className="py-3 px-lg text-on-surface-variant text-[11px]">{row.note}</td>
              <td className="py-3 px-lg text-right">
                <div className="flex justify-end gap-2">
                  <button onClick={() => onPreview?.(row.ver)} className="text-[11px] text-primary hover:underline">
                    预览
                  </button>
                  {!row.current && (
                    <button onClick={() => onRollback?.(row.ver)} className="text-[11px] text-yellow-700 hover:underline">
                      回退到此版本
                    </button>
                  )}
                  {row.current && <span className="text-[11px] text-on-surface-variant">当前版本</span>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VersionTable;
