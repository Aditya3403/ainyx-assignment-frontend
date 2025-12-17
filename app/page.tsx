import TopBar from "@/components/layout/TopBar";
import LeftRail from "@/components/layout/LeftRail";
import GraphCanvas from "@/components/canvas/GraphCanvas";
import ServiceNodeInspector from "@/components/inspector/ServiceNodeInspector";

export default function HomePage() {
  return (
    <div
      className="flex w-screen h-screen"
      style={{
        backgroundColor: "#020409",
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <LeftRail />

      <div className="flex flex-col flex-1">
        <TopBar />

       <div className="flex flex-1 overflow-hidden">
          <div className="flex-1">
            <GraphCanvas />
          </div>

          <ServiceNodeInspector />
        </div>
      </div>
    </div>
  );
}
