"use client";

import {
  ReactFlow,
  Controls,
  Node,
  Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import ServiceNode from "./ServiceNode";
import { useAppStore } from "@/store/useAppStore";
import { useState, useMemo, useCallback } from "react";
import { applyNodeChanges, NodeChange } from "@xyflow/react";
import { NodeBase } from "@xyflow/system";

const nodeTypes = { service: ServiceNode };


const initialNodes: Node[] = [
  {
    id: "postgres",
    type: "service",
    position: { x: 460, y: 80 },
    data: {
      title: "Postgres",
      status: "Healthy",
      cpu: 50,
      description: "",
    },
  },
  {
    id: "redis",
    type: "service",
    position: { x: 120, y: 320 },
    data: {
      title: "Redis",
      status: "Down",
      cpu: 30,
      description: "",
    },
  },
  {
    id: "mongodb",
    type: "service",
    position: { x: 720, y: 320 },
    data: {
      title: "MongoDB",
      status: "Degraded",
      cpu: 70,
      description: "",
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: "e1",
    source: "postgres",
    target: "redis",
  },
  {
    id: "e2",
    source: "postgres",
    target: "mongodb",
  },
];

export default function GraphCanvas() {
  const setSelectedNodeId = useAppStore((s) => s.setSelectedNodeId);
  const selectedNodeId = useAppStore((s) => s.selectedNodeId);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const [nodes, setNodes] = useState<Node[]>(initialNodes);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId),
    [nodes, selectedNodeId]
  );

  const onNodesChange = useCallback(
  (changes: NodeChange[]) => {
    setNodes((nds) => applyNodeChanges(changes, nds));
  },
  []
);
  useAppStore.setState({
    selectedNode,
    updateSelectedNode: (data: any) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === selectedNodeId ? { ...n, data: { ...n.data, ...data } } : n
        )
      );
    },
  });

  return (
    <div className="h-full bg-transparent">
      <ReactFlow
  nodes={nodes}
  edges={edges}
  nodeTypes={nodeTypes}
  fitView
  onNodesChange={onNodesChange}
  onNodeClick={(_, node) => setSelectedNodeId(node.id)}
  onPaneClick={() => setSelectedNodeId(null)}
>
        <Controls />
      </ReactFlow>
    </div>
  );
}
function setNodes(arg0: (nds: any) => NodeBase[]) {
    throw new Error("Function not implemented.");
}

