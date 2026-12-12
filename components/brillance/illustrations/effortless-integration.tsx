import type React from "react";
import type { UiMessages } from "@/lib/messages";

/**
 * Illustration 3 — "Your SDM takes over"
 * Shows a sprint board with columns: To Do / In Progress / Done, plus a daily standup note.
 */
interface Props {
  labels: UiMessages["illustrations"]["sprint"];
  width?: number | string;
  height?: number | string;
  className?: string;
  theme?: "light" | "dark";
}

const columns = [
  {
    color: "rgba(55,50,47,0.20)",
  },
  {
    color: "#F59E0B",
  },
  {
    color: "#10B981",
  },
];

const EffortlessIntegration: React.FC<Props> = ({ labels, width = 482, height = 300, className = "" }) => {
  const bg = "#ffffff";
  const border = "rgba(55,50,47,0.12)";
  const labelColor = "rgba(55,50,47,0.45)";
  const textColor = "#37322F";

  return (
    <div
      className={className}
      style={{ width, height, display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}
      role="img"
      aria-label={labels.ariaLabel}
    >
      <div style={{ width: 300, display: "flex", flexDirection: "column", gap: 10 }}>
        {/* SDM header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#37322F", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 9, color: "#FBFAF9" }}>SDM</span>
            </div>
            <div>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 10, color: textColor }}>{labels.sprint}</span>
            </div>
          </div>
          <div style={{ background: "rgba(16,185,129,0.12)", borderRadius: 99, padding: "2px 7px" }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 8, fontWeight: 600, color: "#059669" }}>{labels.onTrack}</span>
          </div>
        </div>

        {/* Sprint board */}
        <div style={{ display: "flex", gap: 6 }}>
          {columns.map((col, c) => (
            <div key={col.color} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
              {/* Column header */}
              <div style={{ display: "flex", alignItems: "center", gap: 4, paddingBottom: 4, borderBottom: `1.5px solid ${col.color}` }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: col.color }} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 8, fontWeight: 600, color: labelColor, textTransform: "uppercase", letterSpacing: "0.05em" }}>{labels.columns[c]}</span>
              </div>
              {/* Tasks */}
              {labels.tasks[c].map((task) => (
                <div key={task} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 5, padding: "5px 7px", boxShadow: "0px 1px 3px rgba(55,50,47,0.06)" }}>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 9, fontWeight: 500, color: textColor, lineHeight: 1.4 }}>{task}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Daily standup note */}
        <div style={{ background: "#F7F5F3", border: `1px solid ${border}`, borderRadius: 6, padding: "8px 10px", display: "flex", gap: 8, alignItems: "flex-start" }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginTop: 1, flexShrink: 0 }}>
            <path d="M6 1a5 5 0 100 10A5 5 0 006 1zm0 2.5v3l2 1.5" stroke={labelColor} strokeWidth="1" strokeLinecap="round" />
          </svg>
          <div>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 9, fontWeight: 600, color: textColor }}>{labels.standup}</span>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 8, color: labelColor, margin: "2px 0 0", lineHeight: 1.5 }}>{labels.standupNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EffortlessIntegration;
