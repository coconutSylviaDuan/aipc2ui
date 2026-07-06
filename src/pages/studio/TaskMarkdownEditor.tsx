import React, { useState } from "react";
import { useAgentStore } from "../../stores/agentStore";

const TaskMarkdownEditor: React.FC = () => {
  const markdown = useAgentStore((s) => s.tasksMarkdown);
  const [editing, setEditing] = useState(markdown);

  // Keep local state in sync with store
  React.useEffect(() => {
    setEditing(markdown);
  }, [markdown]);

  if (!markdown) return null;

  return (
    <div className="bg-white border border-outline-variant rounded-lg p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-on-surface">任务清单 (Task List)</h3>
        <span className="text-[10px] text-on-surface-variant">Markdown 格式，可直接编辑</span>
      </div>
      <textarea
        className="w-full h-64 p-3 text-xs font-mono resize-none border border-outline-variant rounded focus:outline-none focus:border-primary"
        value={editing}
        onChange={(e) => setEditing(e.target.value)}
      />
    </div>
  );
};

export default TaskMarkdownEditor;
