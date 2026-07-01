import React from "react";

interface ApiItem {
  path: string;
  name: string;
  status: "STABLE" | "LEGACY";
}

interface ApiDirectoryProps {
  items: ApiItem[];
  selectedIndex?: number;
  onSelect?: (index: number) => void;
}

const ApiDirectory: React.FC<ApiDirectoryProps> = ({ items, selectedIndex = 0, onSelect }) => {
  return (
    <section className="bg-white border border-outline-variant rounded-sm overflow-hidden flex flex-col">
      <div className="p-md border-b border-outline-variant flex justify-between bg-surface-container-lowest">
        <h3 className="font-bold">接口目录</h3>
        <button className="text-primary"><span className="material-symbols-outlined">filter_list</span></button>
      </div>
      <div className="divide-y divide-outline-variant">
        {items.map((item, idx) => (
          <div
            key={idx}
            onClick={() => onSelect?.(idx)}
            className={`p-md cursor-pointer ${idx === selectedIndex ? "bg-surface-container-low border-l-4 border-primary" : "hover:bg-surface-container-low"}`}
          >
            <div className="flex justify-between items-start mb-xs font-mono text-[12px]">
              <span className="text-primary">{item.path}</span>
              <span className={`px-1 rounded font-bold ${item.status === "STABLE" ? "bg-blue-100 text-blue-800" : "bg-surface-variant"} text-[10px]`}>
                {item.status}
              </span>
            </div>
            <h4 className="font-bold text-[14px]">{item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ApiDirectory;
