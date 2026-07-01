import React from "react";
import Header from "../../components/layout/Header";
import SystemMonitor from "./SystemMonitor";
import AuditLogTable from "./AuditLogTable";

const Logs: React.FC = () => {
  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="系统管理与日志" />
      <main className="p-gutter overflow-y-auto">
        <SystemMonitor />
        <AuditLogTable />
      </main>
    </div>
  );
};

export default Logs;
