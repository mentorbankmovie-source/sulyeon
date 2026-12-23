import "@fontsource/noto-sans-kr/700.css";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MOON_ENDING_FRAMES } from "./AdWithEnding";
import { VerticalEnding } from "./AiVsSaju";
import type { Subtitle } from "./subtitles";

// "실패의 연속이었던 2026년" 세로 광고 (앞부분 1.5배속본, 578프레임) + 자막 + 달 엔딩
export const FAIL2027_MAIN_FRAMES = 578;
export const FAIL2027_FRAMES = FAIL2027_MAIN_FRAMES + MOON_ENDING_FRAMES;

const SUBS: Subtitle[] = [
  { start: 0.65, end: 3.3, text: "실패의 연속이었던 2026년." },
  { start: 8.0, end: 11.3, text: "2027년, 더 이상 실패하고 싶지 않아." },
  { start: 11.45, end: 12.8, text: "저, 상담 좀 받고 싶어요." },
  { start: 12.85, end: 14.85, text: "실패가 아니라 때가 아니었던 거예요." },
  { start: 14.9, end: 16.3, text: "3월에 다시 해보세요." },
  { start: 20.8, end: 23.65, text: "실패한 게 아니라\n타이밍이 아니었던 거예요." },
];

const VerticalSubs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sub = SUBS.find((s) => t >= s.start && t < s.end);
  if (!sub) return null;
  const opacity = interpolate(t, [sub.start, sub.start + 0.12, sub.end - 0.12, sub.end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div
        style={{
          opacity,
          maxWidth: 980,
          textAlign: "center",
          whiteSpace: "pre-line",
          fontFamily: "'Noto Sans KR', sans-serif",
          fontWeight: 700,
          fontSize: 54,
          lineHeight: 1.3,
          color: "white",
          padding: "14px 34px",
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

export const Fail2027Ad: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <Sequence durationInFrames={FAIL2027_MAIN_FRAMES}>
      <OffthreadVideo src={staticFile("fail2027/main.mp4")} style={{ width: "100%", height: "100%" }} />
      <VerticalSubs />
    </Sequence>
    <Sequence from={FAIL2027_MAIN_FRAMES}>
      <VerticalEnding />
    </Sequence>
  </AbsoluteFill>
);
