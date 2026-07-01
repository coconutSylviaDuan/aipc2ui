import React from "react";
import Header from "../../components/layout/Header";
import FilterSidebar from "./FilterSidebar";
import AuditItem from "./AuditItem";

const auditItems = [
  {
    id: "AQ-902",
    title: "策略引擎核心参数变更 #AQ-902",
    submitter: "李德华",
    time: "2小时前",
    risk: "中级风险",
    riskVariant: "medium" as const,
    diffs: [
      { type: "removed" as const, text: '"volatility_threshold": 0.15' },
      { type: "added" as const, text: '"volatility_threshold": 0.12' },
    ],
  },
];

const Audit: React.FC = () => {
  const [activeFilter, setActiveFilter] = React.useState("pending");

  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="统一审核中心" />
      <main className="p-gutter overflow-y-auto">
        <div className="grid grid-cols-12 gap-lg">
          <FilterSidebar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
          <div className="col-span-9 space-y-lg">
            {auditItems.map((item) => (
              <AuditItem key={item.id} {...item} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Audit;
