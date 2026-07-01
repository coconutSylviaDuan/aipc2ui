import React from "react";

interface ComponentItem {
  name: string;
  status: string;
  calls: number;
  active?: boolean;
}

interface ComponentListProps {
  items: ComponentItem[];
  onSelect?: (name: string) => void;
  onNew?: () => void;
}

const statusColors: Record<string, string> = {
  "已发布": "bg-green-100 text-green-700",
  "测试中": "bg-yellow-100 text-yellow-700",
  "已下架": "bg-gray-100 text-gray-600",
};

const ComponentList: React.FC<ComponentListProps> = ({ items, onSelect, onNew }) => {
  return (
    <section>
      <div className="flex justify-between items-center mb-sm">
        <label className="text-[10px] font-bold uppercase">组件功能列表</label>
        <button onClick={onNew} className="text-secondary text-[10px] font-bold hover:underline">
          + 新建
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div
            key={idx}
            onClick={() => onSelect?.(item.name)}
            className={`p-sm border rounded cursor-pointer transition-all ${
              item.active
                ? "border-secondary bg-secondary/5"
                : "border-outline-variant hover:border-secondary bg-surface-container-lowest"
            }`}
          >
            <div className="flex justify-between items-start mb-1">
              <span className="text-[13px] font-bold text-on-surface">{item.name}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded ${statusColors[item.status] || "bg-gray-100 text-gray-600"}`}>
                {item.status}
              </span>
            </div>
            <div className="text-[11px] text-on-surface-variant">
              调用次数: {item.calls.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ComponentList;
