import React from "react";

interface WorkflowCanvasProps {
  children: React.ReactNode;
}

const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({ children }) => {
  return (
    <section className="flex-1 relative canvas-dot-grid bg-background overflow-hidden">
      {children}
    </section>
  );
};

export default WorkflowCanvas;
