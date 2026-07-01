import React from "react";

const AuditLogTable: React.FC = () => {
  return (
    <section className="bg-white border border-outline-variant">
      <div className="p-lg border-b border-outline-variant flex justify-between">
        <h3 className="font-bold">审计日志</h3>
        <button className="text-[12px] font-bold border border-outline-variant px-3 py-1">导出 CSV</button>
      </div>
      <table className="w-full text-left">
        <thead className="bg-surface-container-low text-[12px] font-bold">
          <tr>
            <th className="p-lg border-b">时间戳</th>
            <th className="p-lg border-b">用户</th>
            <th className="p-lg border-b">操作</th>
            <th className="p-lg border-b">资源</th>
          </tr>
        </thead>
        <tbody className="text-[13px] font-mono divide-y divide-outline-variant">
          <tr>
            <td className="p-lg">2023-11-24 13:45:02</td>
            <td className="p-lg">james.doe@glacier.ai</td>
            <td className="p-lg text-blue-600 font-bold">UPDATE_CONFIG</td>
            <td className="p-lg">sys.workflow.concurrency</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};

export default AuditLogTable;
