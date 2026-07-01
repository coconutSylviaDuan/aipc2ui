import React from "react";

interface TagProps {
  status: string;
}

const statusColorMap: Record<string, string> = {
  "已发布": "bg-green-100 text-green-700",
  "发布中": "bg-green-100 text-green-700",
  "测试中": "bg-yellow-100 text-yellow-700",
  "已下架": "bg-gray-100 text-gray-600",
  "已停止": "bg-gray-100 text-gray-600",
  "已回退": "bg-orange-100 text-orange-700",
  "STABLE": "bg-blue-100 text-blue-800",
  "LEGACY": "bg-surface-variant",
  "待审核": "bg-secondary-container text-on-secondary-container",
  "已通过": "bg-green-100 text-green-700",
};

const Tag: React.FC<TagProps> = ({ status }) => {
  const colorClass = statusColorMap[status] || "bg-gray-100 text-gray-600";

  return (
    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${colorClass}`}>
      {status}
    </span>
  );
};

export default Tag;
