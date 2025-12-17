"use client";

import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { useAppStore } from "@/store/useAppStore";

export default function ServiceNodeInspector() {
  const selectedNode = useAppStore((s) => s.selectedNode);
  const updateNode = useAppStore((s) => s.updateSelectedNode);
  const activeTab = useAppStore((s) => s.activeInspectorTab);
  const setActiveTab = useAppStore((s) => s.setActiveInspectorTab);

  if (!selectedNode) return null;

  const { title, status, cpu, description } = selectedNode.data;

  const statusColor =
    status === "Healthy"
      ? "text-green-400 border-green-400"
      : status === "Degraded"
      ? "text-yellow-400 border-yellow-400"
      : "text-red-400 border-red-400";

  return (
    <aside className="w-[300px] h-[300px] border border-white/10 bg-black/40 rounded-md backdrop-blur-md p-4 z-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-medium">{title}</h3>
        <Badge variant="outline" className={statusColor}>
          {status}
        </Badge>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
        <TabsList className="mb-4 bg-white/5 w-full">
          <TabsTrigger value="config">Config</TabsTrigger>
          <TabsTrigger value="runtime">Runtime</TabsTrigger>
        </TabsList>

        {/* CONFIG TAB */}
        <TabsContent value="config" className="space-y-4">
          <Input
            value={title}
            onChange={(e) => updateNode?.({ title: e.target.value })}
            placeholder="Service name"
          />

          <Textarea
            value={description}
            onChange={(e) =>
              updateNode?.({ description: e.target.value })
            }
            placeholder="Description"
          />
        </TabsContent>

        {/* RUNTIME TAB */}
        <TabsContent value="runtime" className="space-y-4">
          <div className="flex items-center gap-2">
            <Slider
              value={[cpu]}
              max={100}
              onValueChange={(v) => updateNode?.({ cpu: v[0] })}
            />
            <Input
              type="number"
              value={cpu}
              onChange={(e) =>
                updateNode?.({ cpu: Number(e.target.value) })
              }
              className="w-20"
            />
          </div>
        </TabsContent>
      </Tabs>
    </aside>
  );
}
