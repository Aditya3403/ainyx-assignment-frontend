import {
  LayoutGrid,
  Server,
  Database,
  Layers,
  Boxes,
} from "lucide-react";

export default function LeftRail() {
  return (
    <aside className="h-[250px] w-14 bg-transparent p-2 rounded-md border border-white/10 flex items-center justify-center self-center">
      <div className="bg-black flex flex-col items-center gap-2">
        <LayoutGrid size={22} className="text-white/80" />
        <Server size={22} className="text-white/50" />
        <Database size={22} className="text-white/50" />
        <Layers size={22} className="text-white/50" />
        <Boxes size={22} className="text-white/50" />
        <Boxes size={22} className="text-white/50" />
        <Boxes size={22} className="text-white/50" />
      </div>
    </aside>
  );
}
