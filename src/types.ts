export type NodeType = "Event" | "Condition" | "Timer" | "Action";
export type WorkflowState = "Draft" | "Active" | "Inactive";
export type Parameters = Record<string, unknown>;

export interface DiagramNode {
  id: string;
  type: NodeType;
  parameters: Parameters;
  position?: { x: number; y: number } | null;
  operation?: string | null;
}

export interface DiagramEdge {
  source: string;
  target: string;
  output?: string | null;
}

export interface Diagram {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface Workflow {
  id: string;
  state: WorkflowState;
  version: number;
  diagram: Diagram;
}

export interface User {
  username: string;
  role: "Editor" | "Reader";
}
