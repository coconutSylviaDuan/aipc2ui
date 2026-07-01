// Workflow types
export type NodeType = "TRIGGER" | "LOGIC" | "ACTION";

export interface WorkflowNode {
  id: string;
  type: NodeType;
  label: string;
  x: number;
  y: number;
}

export interface WorkflowEdge {
  from: string;
  to: string;
}
