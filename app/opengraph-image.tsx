import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #0f172a 0%, #1a1a2e 50%, #1e293b 100%)",
          position: "relative",
          overflow: "hidden",
          padding: "80px",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: 100,
            right: -100,
            width: 600,
            height: 600,
            borderRadius: 9999,
            background: "rgba(6, 182, 212, 0.08)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 400,
            height: 400,
            borderRadius: 9999,
            background: "rgba(59, 130, 246, 0.08)",
          }}
        />

        {/* Accent line */}
        <div
          style={{
            width: 80,
            height: 4,
            background: "#06b6d4",
            borderRadius: 2,
            marginBottom: 24,
          }}
        />

        {/* Brand name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            fontFamily: "sans-serif",
            marginBottom: 12,
          }}
        >
          ChatInfer
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: "#06b6d4",
            fontFamily: "sans-serif",
            marginBottom: 24,
          }}
        >
          AI Inference and Chatbot Platform
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 20,
            color: "#94a3b8",
            fontFamily: "sans-serif",
            lineHeight: 1.6,
            marginBottom: 0,
          }}
        >
          Build AI chat apps with unified inference APIs, chatbot tools,
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#94a3b8",
            fontFamily: "sans-serif",
            lineHeight: 1.6,
            marginBottom: 0,
          }}
        >
          and knowledge base assistants.
        </div>

        {/* Code block (right side) */}
        <div
          style={{
            position: "absolute",
            right: 80,
            top: 160,
            width: 420,
            padding: "24px 28px",
            background: "rgba(255, 255, 255, 0.05)",
            borderRadius: 16,
            border: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace" }}>
            const response = await fetch(
          </span>
          <span style={{ fontSize: 14, color: "#22d3ee", fontFamily: "monospace", paddingLeft: 24 }}>
            "https://api.chatinfer.com/v1/chat",
          </span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace", paddingLeft: 24 }}>
            {"{"}
          </span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace", paddingLeft: 48 }}>
            method: "POST",
          </span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace", paddingLeft: 48 }}>
            headers: {"{"} Authorization: "
          </span>
          <span style={{ fontSize: 14, color: "#f59e0b", fontFamily: "monospace" }}>
            Bearer YOUR_KEY" {"}"},
          </span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace", paddingLeft: 48 }}>
            body: JSON.stringify({"{"})
          </span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace", paddingLeft: 72 }}>
            model: "chatinfer-default",
          </span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace", paddingLeft: 72 }}>
            messages: [{"{"} role: "user",
          </span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace", paddingLeft: 96 }}>
            content: "Hello!" {"}"}]
          </span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace", paddingLeft: 48 }}>
            {"}"})
          </span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontFamily: "monospace" }}>
            {"}"});
          </span>
        </div>

        {/* Bottom accent bar */}
        <div
          style={{
            position: "absolute",
            bottom: 80,
            left: 80,
            width: 200,
            height: 3,
            background: "#06b6d4",
            borderRadius: 2,
          }}
        />

        {/* URL */}
        <div
          style={{
            position: "absolute",
            bottom: 68,
            left: 80,
            fontSize: 16,
            color: "#94a3b8",
            fontFamily: "sans-serif",
          }}
        >
          chatinfer.com
        </div>
      </div>
    ),
    { ...size }
  );
}
