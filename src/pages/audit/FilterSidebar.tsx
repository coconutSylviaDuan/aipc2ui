import React from "react";

interface FilterSidebarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ activeFilter, onFilterChange }) => {
  const filters = [
    { key: "pending", label: "待审核", count: 12 },
    { key: "approved", label: "已通过", count: 128 },
  ];

  return (
    <aside className="col-span-3 space-y-lg">
      <div className="p-md border border-outline-variant bg-white">
        <h4 className="text-[12px] font-bold opacity-60 mb-md uppercase">状态筛选</h4>
        <div className="space-y-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => onFilterChange(f.key)}
              className={`w-full flex justify-between p-sm text-[14px] ${
                activeFilter === f.key
                  ? "bg-surface-container-low border-r-2 border-primary text-primary font-bold"
                  : "hover:bg-surface-container"
              }`}
            >
              <span>{f.label}</span>
              <span className={activeFilter === f.key ? "bg-primary text-white text-[10px] px-2 rounded-full" : "opacity-40"}>
                {f.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
