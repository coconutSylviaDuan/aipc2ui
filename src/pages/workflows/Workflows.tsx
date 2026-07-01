import React from "react";
import Header from "../../components/layout/Header";
import NodePalette from "./NodePalette";
import CanvasControls from "./CanvasControls";
import WorkflowCanvas from "../../components/widgets/WorkflowCanvas";
import CanvasNode from "../../components/widgets/CanvasNode";

const Workflows: React.FC = () => {
  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="业务工作流编排" />
      <div className="flex-1 flex overflow-hidden">
        <NodePalette nodes={["数据源接口", "ETL 处理器", "Quant 计算引擎"]} />
        <WorkflowCanvas>
          <CanvasNode
            type="TRIGGER"
            title="实时行情触发"
            description="Market Data Feed Ingestion"
            style={{ top: "80px", left: "80px", width: "224px" }}
          />
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <path d="M 304 140 C 400 140, 350 240, 440 240" fill="none" stroke="#006686" strokeDasharray="4" strokeWidth="2"></path>
          </svg>
          <CanvasNode
            type="LOGIC"
            title="异常点过滤"
            code="if tick.price > 1.05 * avg: drop()"
            style={{ top: "192px", left: "440px", width: "256px" }}
          />
          <CanvasControls />
        </WorkflowCanvas>
      </div>
    </div>
  );
};

export default Workflows;
