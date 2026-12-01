import "@fontsource/noto-sans-kr/700.css";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { Subtitle } from "./subtitles";

export const Subtitles: React.FC<{ subtitles: Subtitle[] }> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sub = subtitles.find((s) => t >= s.start && t < s.end);
  if (!sub) return null;

  const fade = 0.12;
  const opacity = interpolate(
    t,
    [sub.start, sub.start + fade, sub.end - fade, sub.end],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 90 }}>
      <div
        style={{
          opacity,
          fontFamily: "'Noto Sans KR', sans-serif",
          fontWeight: 700,
          fontSize: 64,
          lineHeight: 1.3,
          color: "white",
          padding: "14px 40px",
          borderRadius: 18,
          backgroundColor: "rgba(0, 0, 0, 0.55)",
          textShadow: "0 2px 6px rgba(0,0,0,0.6)",
          letterSpacing: -0.5,
        }}
      >
        {sub.text}
      </div>
    </AbsoluteFill>
  );
};
