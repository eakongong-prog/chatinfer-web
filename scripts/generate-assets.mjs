// Script to generate favicon, apple-touch-icon, and OG image for ChatInfer
// Uses Node.js built-in modules only - no external dependencies needed

import { createCanvas, registerFont } from "canvas";
import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");

if (!existsSync(publicDir)) {
  mkdirSync(publicDir, { recursive: true });
}

// ============================================================
// Color palette
// ============================================================
const colors = {
  bg: "#0f172a", // slate-950
  bgGradientEnd: "#1e293b", // slate-800
  accent: "#06b6d4", // cyan-500
  accentLight: "#22d3ee", // cyan-400
  white: "#ffffff",
  muted: "#94a3b8", // slate-400
  blue: "#3b82f6", // blue-500
};

// ============================================================
// Helper: draw rounded rect
// ============================================================
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ============================================================
// 1. Favicon (icon.png) - 32x32
// ============================================================
function generateFavicon() {
  const size = 32;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  // Background circle
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
  ctx.fillStyle = colors.bg;
  ctx.fill();

  // "C" letter
  ctx.font = "bold 18px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = colors.accent;
  ctx.fillText("C", size / 2 - 1, size / 2 + 1);

  writeFileSync(join(publicDir, "favicon.ico"), canvas.toBuffer("image/png"));
  writeFileSync(join(publicDir, "icon.png"), canvas.toBuffer("image/png"));
  console.log("✅ Generated favicon.ico and icon.png (32x32)");
}

// ============================================================
// 2. Apple Touch Icon - 180x180
// ============================================================
function generateAppleTouchIcon() {
  const size = 180;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  // Background
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, colors.bg);
  gradient.addColorStop(1, colors.bgGradientEnd);
  ctx.fillStyle = gradient;
  roundRect(ctx, 0, 0, size, size, 36);
  ctx.fill();

  // Accent circle
  ctx.beginPath();
  ctx.arc(size / 2, size / 2 - 8, 48, 0, Math.PI * 2);
  ctx.fillStyle = colors.accent;
  ctx.fill();

  // "CI" text
  ctx.font = "bold 52px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = colors.white;
  ctx.fillText("CI", size / 2, size / 2 - 8);

  writeFileSync(join(publicDir, "apple-icon.png"), canvas.toBuffer("image/png"));
  console.log("✅ Generated apple-icon.png (180x180)");
}

// ============================================================
// 3. OG Image - 1200x630
// ============================================================
function generateOgImage() {
  const w = 1200;
  const h = 630;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext("2d");

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, colors.bg);
  gradient.addColorStop(0.5, "#1a1a2e");
  gradient.addColorStop(1, colors.bgGradientEnd);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  // Decorative circles (background)
  ctx.globalAlpha = 0.08;
  ctx.beginPath();
  ctx.arc(950, 200, 300, 0, Math.PI * 2);
  ctx.fillStyle = colors.accent;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(200, 500, 200, 0, Math.PI * 2);
  ctx.fillStyle = colors.blue;
  ctx.fill();
  ctx.globalAlpha = 1;

  // Accent line
  ctx.fillStyle = colors.accent;
  ctx.fillRect(80, 80, 80, 4);

  // Brand name
  ctx.font = "bold 72px sans-serif";
  ctx.fillStyle = colors.white;
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.fillText("ChatInfer", 80, 100);

  // Tagline
  ctx.font = "28px sans-serif";
  ctx.fillStyle = colors.accent;
  ctx.fillText("AI Inference and Chatbot Platform", 80, 190);

  // Description
  ctx.font = "20px sans-serif";
  ctx.fillStyle = colors.muted;
  const desc =
    "Build AI chat apps with unified inference APIs, chatbot tools,\nand knowledge base assistants.";
  const lines = desc.split("\n");
  lines.forEach((line, i) => {
    ctx.fillText(line, 80, 250 + i * 32);
  });

  // Code block decoration (right side)
  const codeX = 700;
  const codeY = 180;
  const codeW = 420;
  const codeH = 280;

  // Code block background
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  roundRect(ctx, codeX, codeY, codeW, codeH, 16);
  ctx.fill();

  // Code block border
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 1;
  roundRect(ctx, codeX, codeY, codeW, codeH, 16);
  ctx.stroke();

  // Code lines
  ctx.font = "14px monospace";
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  const codeLines = [
    'const response = await fetch("https://api.chatinfer.com/v1/chat", {',
    '  method: "POST",',
    '  headers: { Authorization: "Bearer YOUR_KEY" },',
    "  body: JSON.stringify({",
    '    model: "chatinfer-default",',
    '    messages: [{ role: "user", content: "Hello!" }]',
    "  })",
    "});",
  ];
  codeLines.forEach((line, i) => {
    // Highlight certain lines
    if (line.includes("chatinfer.com")) {
      ctx.fillStyle = colors.accentLight;
    } else if (line.includes("YOUR_KEY")) {
      ctx.fillStyle = "#f59e0b";
    } else {
      ctx.fillStyle = "rgba(255,255,255,0.6)";
    }
    ctx.fillText(line, codeX + 24, codeY + 28 + i * 28);
  });

  // Bottom accent bar
  ctx.fillStyle = colors.accent;
  ctx.fillRect(80, h - 80, 200, 3);

  // URL
  ctx.font = "16px sans-serif";
  ctx.fillStyle = colors.muted;
  ctx.textBaseline = "bottom";
  ctx.fillText("chatinfer.com", 80, h - 60);

  writeFileSync(join(publicDir, "og-image.png"), canvas.toBuffer("image/png"));
  console.log("✅ Generated og-image.png (1200x630)");
}

// ============================================================
// Run all
// ============================================================
try {
  generateFavicon();
  generateAppleTouchIcon();
  generateOgImage();
  console.log("\n🎉 All brand assets generated successfully!");
} catch (err) {
  console.error("❌ Error generating assets:", err.message);
  console.log("\n💡 Tip: Make sure 'canvas' npm package is installed:");
  console.log("  npm install canvas");
  process.exit(1);
}
