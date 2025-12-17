import { memo } from "react";
import { Handle, Position } from "@xyflow/react";

const ServiceNode = memo(({ data }: any) => {
  return (
    <div
      style={{
        width: 300,
        background: "#07090d",
        borderRadius: 14,
        padding: 16,
        color: "#e5e7eb",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ fontWeight: 600 }}>{data.title}</div>
        <div
          style={{
            background: "#052e16",
            color: "#22c55e",
            padding: "4px 8px",
            borderRadius: 8,
            fontSize: 12,
          }}
        >
          $0.03 / HR
        </div>
      </div>

      {/* Metrics */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 12,
          fontSize: 12,
          opacity: 0.8,
        }}
      >
        <span>0.02</span>
        <span>0.05 GB</span>
        <span>10.00 GB</span>
        <span>1</span>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 8,
          marginTop: 12,
        }}
      >
        {["CPU", "Memory", "Disk", "Region"].map((tab) => (
          <div
            key={tab}
            style={{
              padding: "6px 10px",
              borderRadius: 8,
              background: tab === "CPU" ? "#ffffff" : "#0f1318",
              color: tab === "CPU" ? "#000" : "#9ca3af",
              fontSize: 12,
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Slider */}
      <div
        style={{
          marginTop: 12,
          height: 6,
          borderRadius: 6,
          background:
            "linear-gradient(90deg,#3b82f6,#22c55e,#f97316,#ef4444)",
        }}
      />

      {/* Status */}
      <div
        style={{
          marginTop: 12,
          fontSize: 12,
          color: data.status === "success" ? "#22c55e" : "#ef4444",
        }}
      >
        {data.status === "success" ? "● Success" : "▲ Error"}
      </div>

      {/* AWS */}
      <div
        style={{
          position: "absolute",
          bottom: 12,
          right: 16,
          fontSize: 14,
          color: "#f59e0b",
        }}
      >
        aws
      </div>

      {/* Handles */}
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
});

export default ServiceNode;
