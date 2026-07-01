import React from "react";

interface Crumb {
  label: string;
  active?: boolean;
}

interface BreadcrumbProps {
  items: Crumb[];
  separator?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, separator = "chevron_right" }) => {
  return (
    <div className="flex items-center gap-2 text-on-surface-variant">
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && (
            <span className="material-symbols-outlined text-[16px]">{separator}</span>
          )}
          <span
            className={`text-[12px] ${item.active ? "font-bold text-primary" : "font-medium"}`}
          >
            {item.label}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumb;
