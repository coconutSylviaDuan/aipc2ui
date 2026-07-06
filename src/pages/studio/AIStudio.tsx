import React, { useEffect } from "react";
import Header from "../../components/layout/Header";
import { useAgentStore } from "../../stores/agentStore";
import { AgentWebSocket } from "../../services/ws";
import RequirementInput from "./RequirementInput";
import StageProgress from "./StageProgress";
import ConnectionIndicator from "./ConnectionIndicator";
import StructuredRequirementCard from "./StructuredRequirementCard";
import MatchResultPanel from "./MatchResultPanel";
import PlanBoard from "./PlanBoard";
import TaskMarkdownEditor from "./TaskMarkdownEditor";
import CorrectionPanel from "./CorrectionPanel";
import GateActions from "./GateActions";
import LogPanel from "./LogPanel";
import LoadingSpinner from "../../components/ui/LoadingSpinner";

const wsRef = { current: null as AgentWebSocket | null };

export function getWS(): AgentWebSocket | null {
  return wsRef.current;
}

const AIStudio: React.FC = () => {
  const stage = useAgentStore((s) => s.stage);
  const taskId = useAgentStore((s) => s.taskId);

  useEffect(() => {
    if (!wsRef.current) {
      wsRef.current = new AgentWebSocket();
    }
    return () => {
      wsRef.current?.close();
      wsRef.current = null;
    };
  }, []);

  const renderStageContent = () => {
    switch (stage) {
      case "INIT":
        return <RequirementInput />;

      case "GENERATING_SPEC":
        return (
          <div className="flex items-center justify-center h-full">
            <LoadingSpinner />
          </div>
        );
      case "AWAITING_SPEC_REVIEW":
        return (
          <div className="flex-1 overflow-y-auto min-h-0 p-gutter space-y-4">
            <StructuredRequirementCard />
            <CorrectionPanel stage="GENERATING_SPEC" />
            <GateActions />
          </div>
        );

      case "RETRIEVING_ASSETS":
      case "MATCHING_ASSETS":
        return (
          <div className="flex items-center justify-center h-full">
            <LoadingSpinner />
          </div>
        );
      case "AWAITING_MATCH_REVIEW":
        return (
          <div className="flex-1 overflow-y-auto min-h-0 p-gutter space-y-4">
            <MatchResultPanel />
            <CorrectionPanel stage="MATCHING_ASSETS" />
            <GateActions />
          </div>
        );

      case "GENERATING_PLAN":
        return (
          <div className="flex items-center justify-center h-full">
            <LoadingSpinner />
          </div>
        );
      case "AWAITING_PLAN_REVIEW":
        return (
          <div className="flex-1 overflow-y-auto min-h-0 p-gutter space-y-4">
            <PlanBoard />
            <CorrectionPanel stage="GENERATING_PLAN" />
            <GateActions />
          </div>
        );

      case "GENERATING_TASKS":
        return (
          <div className="flex items-center justify-center h-full">
            <LoadingSpinner />
          </div>
        );
      case "AWAITING_TASKS_REVIEW":
        return (
          <div className="flex-1 overflow-y-auto min-h-0 p-gutter space-y-4">
            <TaskMarkdownEditor />
            <GateActions />
          </div>
        );

      case "BLOCKED":
        return (
          <div className="flex-1 flex items-center justify-center p-gutter">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md text-center">
              <span className="material-symbols-outlined text-4xl text-red-500 mb-2">error</span>
              <p className="text-sm text-red-700 font-bold">任务阻塞</p>
              <p className="text-xs text-red-600 mt-1">请查看日志了解详情，或重新提交需求</p>
            </div>
          </div>
        );

      case "COMPLETED":
        return (
          <div className="flex-1 flex items-center justify-center p-gutter">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 max-w-md text-center">
              <span className="material-symbols-outlined text-4xl text-green-500 mb-2">check_circle</span>
              <p className="text-sm text-green-700 font-bold">Phase 1 完成!</p>
              <p className="text-xs text-green-600 mt-1">Spec、Plan、Tasks 已生成</p>
              {taskId && (
                <p className="text-[10px] text-green-500 mt-2 font-mono">分支: feature/agent-{taskId}</p>
              )}
            </div>
          </div>
        );

      case "CANCELLED":
        return (
          <div className="flex-1 flex items-center justify-center p-gutter">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 max-w-md text-center">
              <span className="material-symbols-outlined text-4xl text-gray-400 mb-2">cancel</span>
              <p className="text-sm text-gray-600 font-bold">任务已取消</p>
              <p className="text-xs text-gray-500 mt-1">可以重新提交需求开始新的任务</p>
            </div>
          </div>
        );

      default:
        return <RequirementInput />;
    }
  };

  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="AI智能界面生成管理" />
      <div className="flex-1 overflow-hidden flex bg-surface-container-low min-h-0">
        {/* Left sidebar: stage progress */}
        <aside className="w-72 border-r border-outline-variant bg-white p-gutter space-y-4 overflow-y-auto shrink-0">
          <ConnectionIndicator />
          <StageProgress />
        </aside>

        {/* Main content: stage-driven */}
        <section className="flex-1 flex flex-col min-h-0">
          {renderStageContent()}
          <LogPanel />
        </section>
      </div>
    </div>
  );
};

export default AIStudio;
