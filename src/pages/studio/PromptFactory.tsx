import React from "react";
import Breadcrumb from "../../components/ui/Breadcrumb";

interface PromptFactoryProps {
  sceneType?: string;
  onSceneChange?: (value: string) => void;
}

const sceneTypes = [
  "交易界面",
  "行情界面",
  "AI界面",
  "设计规范Design.md",
  "工程规范Engineering.md",
  "代码规范Code.md",
];

const PromptFactory: React.FC<PromptFactoryProps> = ({ sceneType = "交易界面", onSceneChange }) => {
  return (
    <div className="flex items-center justify-between mb-1 shrink-0">
      <Breadcrumb
        items={[
          { label: "提示词工厂" },
          { label: "买入卖出模块 v2.4", active: true },
        ]}
      />
      <select
        value={sceneType}
        onChange={(e) => onSceneChange?.(e.target.value)}
        className="bg-white border border-outline-variant text-[12px] px-3 py-1.5 rounded"
      >
        {sceneTypes.map((t) => (
          <option key={t}>{`场景类型: ${t}`}</option>
        ))}
      </select>
    </div>
  );
};

export default PromptFactory;
