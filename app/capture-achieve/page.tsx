import AchieveV1 from "./v1";
import AchieveV2 from "./v2";
import AchieveV3 from "./v3";

export default function CaptureAchieve() {
  return (
    <div style={{ background: "#fff" }}>
      <div style={{ padding: "16px 32px", background: "#f5f5f7", borderBottom: "1px solid #e8e8ed", fontSize: 11, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", color: "#6e6e73" }}>Version 1 — Texte éditorial</div>
      <AchieveV1 />
      <div style={{ padding: "16px 32px", background: "#f5f5f7", borderTop: "1px solid #e8e8ed", borderBottom: "1px solid #e8e8ed", fontSize: 11, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", color: "#6e6e73" }}>Version 2 — Chiffre héro</div>
      <AchieveV2 />
      <div style={{ padding: "16px 32px", background: "#f5f5f7", borderTop: "1px solid #e8e8ed", borderBottom: "1px solid #e8e8ed", fontSize: 11, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", color: "#6e6e73" }}>Version 3 — Bento asymétrique</div>
      <AchieveV3 />
    </div>
  );
}
