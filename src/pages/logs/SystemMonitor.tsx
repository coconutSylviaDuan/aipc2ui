import React from "react";
import StatCard from "../../components/ui/StatCard";

const SystemMonitor: React.FC = () => {
  const stats = [
    { label: "CPU 使用率", value: "14.2%", icon: "memory" },
    { label: "内存负载", value: "4.8GB / 32GB", icon: "database" },
    { label: "活动连接", value: "1,024", icon: "lan" },
    { label: "磁盘空间", value: "82% 可用", icon: "hard_drive" },
  ];

  return (
    <section className="mb-xl grid grid-cols-4 gap-lg">
      {stats.map((stat) => (
        <StatCard key={stat.label} label={stat.label} value={stat.value} icon={stat.icon} />
      ))}
    </section>
  );
};

export default SystemMonitor;
